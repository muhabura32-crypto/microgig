import prisma from '@/lib/db';

export type LeaderboardType = 'daily' | 'weekly' | 'monthly' | 'allTime';

export async function getLeaderboard(type: LeaderboardType = 'allTime', limit: number = 10) {
  let dateFilter: Date | undefined;
  
  const now = new Date();
  switch (type) {
    case 'daily':
      dateFilter = new Date(now.setHours(0, 0, 0, 0));
      break;
    case 'weekly':
      dateFilter = new Date(now.setDate(now.getDate() - 7));
      break;
    case 'monthly':
      dateFilter = new Date(now.setMonth(now.getMonth() - 1));
      break;
    case 'allTime':
    default:
      dateFilter = undefined;
  }

  const where = dateFilter
    ? {
        transactions: {
          some: {
            type: 'EARNING',
            status: 'COMPLETED',
            createdAt: { gte: dateFilter },
          },
        },
        status: 'ACTIVE',
      }
    : { status: 'ACTIVE' };

  const users = await prisma.user.findMany({
    where,
    select: {
      id: true,
      username: true,
      country: true,
      lifetimeEarnings: true,
      totalTasks: true,
    },
    orderBy: { lifetimeEarnings: 'desc' },
    take: limit,
  });

  return users.map((user, index) => ({
    rank: index + 1,
    ...user,
    avatar: user.username.slice(0, 2).toUpperCase(),
  }));
}

export async function getUserRank(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { lifetimeEarnings: true },
  });

  if (!user) return null;

  const rank = await prisma.user.count({
    where: {
      lifetimeEarnings: { gt: user.lifetimeEarnings },
      status: 'ACTIVE',
    },
  });

  return rank + 1;
}

export async function getTopCountries() {
  const users = await prisma.user.groupBy({
    by: ['country'],
    _count: true,
    _sum: {
      lifetimeEarnings: true,
    },
    orderBy: { _count: { country: 'desc' } },
    take: 5,
  });

  return users.map(u => ({
    country: u.country,
    users: u._count,
    earnings: u._sum.lifetimeEarnings || 0,
  }));
}

export async function getEarningsStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [todayEarnings, weekEarnings, monthEarnings, totalEarnings, todayTasks, totalTasks] = await Promise.all([
    prisma.transaction.aggregate({
      where: { type: 'EARNING', status: 'COMPLETED', createdAt: { gte: today } },
      _sum: { amount: true },
    }),
    prisma.transaction.aggregate({
      where: { 
        type: 'EARNING', 
        status: 'COMPLETED', 
        createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } 
      },
      _sum: { amount: true },
    }),
    prisma.transaction.aggregate({
      where: { 
        type: 'EARNING', 
        status: 'COMPLETED', 
        createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } 
      },
      _sum: { amount: true },
    }),
    prisma.transaction.aggregate({
      where: { type: 'EARNING', status: 'COMPLETED' },
      _sum: { amount: true },
    }),
    prisma.taskSubmission.count({
      where: { 
        status: 'APPROVED',
        createdAt: { gte: today },
      },
    }),
    prisma.taskSubmission.count({
      where: { status: 'APPROVED' },
    }),
  ]);

  return {
    today: todayEarnings._sum.amount?.toNumber() || 0,
    week: weekEarnings._sum.amount?.toNumber() || 0,
    month: monthEarnings._sum.amount?.toNumber() || 0,
    total: totalEarnings._sum.amount?.toNumber() || 0,
    todayTasks,
    totalTasks,
  };
}
