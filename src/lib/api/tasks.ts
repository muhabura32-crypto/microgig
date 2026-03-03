import prisma from '@/lib/db';
import { cacheGet, cacheSet } from '@/lib/redis';
import { getLootablyTasks, getCPXTasks, getAdGateTasks } from '@/lib/providers';
import { getAfricaTasks } from '@/lib/providers/africa-providers';
import { getAllProviderTasks } from '@/lib/providers/additional-providers';

export interface TaskFilters {
  country?: string;
  category?: string;
  taskType?: string;
  minPayout?: number;
  maxPayout?: number;
  limit?: number;
  offset?: number;
  sortBy?: string;
  difficulty?: string;
}

export async function getTasks(filters: TaskFilters = {}) {
  const { 
    country, 
    category, 
    taskType, 
    minPayout, 
    maxPayout, 
    limit = 20, 
    offset = 0,
    sortBy = 'payout',
    difficulty 
  } = filters;

  // Try to get from cache first
  const cacheKey = `tasks:${country || 'all'}:${category || 'all'}:${minPayout || 0}:${sortBy}:${limit}:${offset}`;
  const cached = await cacheGet<unknown[]>(cacheKey);
  
  if (cached) {
    return cached;
  }

  // Build where clause for database query
  const where: Record<string, unknown> = {
    status: 'ACTIVE',
  };

  if (country) {
    where.OR = [
      { country: country.toUpperCase() },
      { country: null },
      { country: 'GLOBAL' },
    ];
  }

  if (category) {
    where.category = category.toLowerCase();
  }

  if (taskType) {
    where.taskType = taskType;
  }

  if (difficulty) {
    where.difficulty = difficulty.toLowerCase();
  }

  if (minPayout !== undefined || maxPayout !== undefined) {
    where.payout = {};
    if (minPayout !== undefined) {
      (where.payout as Record<string, number>).gte = minPayout;
    }
    if (maxPayout !== undefined) {
      (where.payout as Record<string, number>).lte = maxPayout;
    }
  }

  // Build orderBy
  let orderBy: Record<string, string>[] = [];
  switch (sortBy) {
    case 'newest':
      orderBy = [{ createdAt: 'desc' }];
      break;
    case 'easiest':
      orderBy = [{ difficulty: 'asc' }, { payout: 'desc' }];
      break;
    case 'time':
      orderBy = [{ estimatedTime: 'asc' }, { payout: 'desc' }];
      break;
    case 'payout':
    default:
      orderBy = [{ isFeatured: 'desc' }, { payout: 'desc' }];
      break;
  }

  const tasks = await prisma.task.findMany({
    where,
    orderBy,
    take: limit,
    skip: offset,
    include: {
      categories: true,
    },
  });

  // If no database tasks, fetch from external providers
  let providerTasks: any[] = [];
  if (tasks.length === 0) {
    try {
      // Fetch from various providers in parallel
      const [lootably, cpx, adgate, africa, additional] = await Promise.allSettled([
        getLootablyTasks(country),
        getCPXTasks(country),
        getAdGateTasks(country),
        getAfricaTasks(country),
        getAllProviderTasks(country),
      ]);

      // Combine all provider tasks
      providerTasks = [
        ...(lootably.status === 'fulfilled' ? lootably.value : []),
        ...(cpx.status === 'fulfilled' ? cpx.value : []),
        ...(adgate.status === 'fulfilled' ? adgate.value : []),
        ...(africa.status === 'fulfilled' ? africa.value : []),
        ...(additional.status === 'fulfilled' ? additional.value : []),
      ];

      // Sort by payout
      providerTasks.sort((a, b) => b.payout - a.payout);
    } catch (error) {
      console.error('Error fetching provider tasks:', error);
    }
  }

  // Combine database tasks with provider tasks
  const allTasks = [...tasks, ...providerTasks].slice(0, limit);

  // Cache for 5 minutes
  await cacheSet(cacheKey, allTasks, 300);

  return allTasks;
}

export async function getTaskById(id: string) {
  const cacheKey = `task:${id}`;
  const cached = await cacheGet<unknown>(cacheKey);
  
  if (cached) {
    return cached;
  }

  const task = await prisma.task.findUnique({
    where: { id },
    include: {
      categories: true,
    },
  });

  if (task) {
    await cacheSet(cacheKey, task, 300);
  }

  return task;
}

export async function getFeaturedTasks(limit: number = 6) {
  const tasks = await prisma.task.findMany({
    where: {
      status: 'ACTIVE',
      isFeatured: true,
    },
    orderBy: { payout: 'desc' },
    take: limit,
  });

  return tasks;
}

export async function getTasksByCategory(categorySlug: string, limit: number = 20) {
  const tasks = await prisma.task.findMany({
    where: {
      status: 'ACTIVE',
      categories: {
        some: {
          slug: categorySlug,
        },
      },
    },
    orderBy: { payout: 'desc' },
    take: limit,
  });

  return tasks;
}

export async function getTasksByCountry(countryCode: string, limit: number = 20) {
  const tasks = await prisma.task.findMany({
    where: {
      status: 'ACTIVE',
      OR: [
        { country: countryCode.toUpperCase() },
        { country: null },
        { country: 'GLOBAL' },
      ],
    },
    orderBy: { payout: 'desc' },
    take: limit,
  });

  return tasks;
}

export async function getTaskCategories() {
  const categories = await prisma.taskCategory.findMany({
    orderBy: { taskCount: 'desc' },
  });

  return categories;
}

export async function getTaskStats() {
  const [totalTasks, activeTasks, totalUsers, totalEarnings] = await Promise.all([
    prisma.task.count(),
    prisma.task.count({ where: { status: 'ACTIVE' } }),
    prisma.user.count(),
    prisma.transaction.aggregate({
      where: { type: 'EARNING', status: 'COMPLETED' },
      _sum: { amount: true },
    }),
  ]);

  return {
    totalTasks,
    activeTasks,
    totalUsers,
    totalEarnings: totalEarnings._sum.amount?.toNumber() || 0,
  };
}

export async function createTask(data: {
  title: string;
  description?: string;
  taskType: string;
  payout: number;
  category?: string;
  country?: string;
  proofType?: string;
  requirements?: Record<string, unknown>;
  requesterId?: string;
}) {
  const task = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      taskType: data.taskType as never,
      payout: data.payout,
      category: data.category,
      country: data.country,
      proofType: data.proofType as never || 'NONE',
      requirements: data.requirements,
      source: 'INTERNAL',
      requesterId: data.requesterId,
    },
  });

  return task;
}

export async function updateTaskStats(taskId: string, approved: boolean) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task) return;

  await prisma.task.update({
    where: { id: taskId },
    data: {
      completedCount: { increment: 1 },
    },
  });
}
