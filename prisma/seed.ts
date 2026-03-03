import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create task categories
  const categories = [
    { name: 'Surveys', slug: 'surveys', icon: '📊', color: '#FF6B6B', taskCount: 0 },
    { name: 'App Installs', slug: 'app-installs', icon: '📱', color: '#4ECDC4', taskCount: 0 },
    { name: 'Video Watching', slug: 'video-watching', icon: '🎬', color: '#FFE66D', taskCount: 0 },
    { name: 'Signups', slug: 'signups', icon: '📝', color: '#95E1D3', taskCount: 0 },
    { name: 'Social Media', slug: 'social-media', icon: '👥', color: '#F38181', taskCount: 0 },
    { name: 'Reviews', slug: 'reviews', icon: '⭐', color: '#FCE38A', taskCount: 0 },
    { name: 'Data Entry', slug: 'data-entry', icon: '⌨️', color: '#EAFD7D', taskCount: 0 },
    { name: 'AI Training', slug: 'ai-training', icon: '🤖', color: '#A8D8EA', taskCount: 0 },
  ];

  for (const category of categories) {
    await prisma.taskCategory.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }

  console.log('Created task categories');

  // Create sample tasks
  const sampleTasks = [
    {
      title: 'Complete a 5-minute survey about shopping habits',
      description: 'Share your opinions about online shopping and earn rewards. Must be 18+ years old.',
      taskType: 'SURVEY',
      payout: 1.50,
      category: 'surveys',
      country: 'NG',
      estimatedTime: 5,
      isFeatured: true,
    },
    {
      title: 'Install and try a new mobile app',
      description: 'Download the app, explore its features for at least 2 minutes, and take a screenshot.',
      taskType: 'APP_INSTALL',
      payout: 0.75,
      category: 'app-installs',
      country: 'KE',
      estimatedTime: 3,
      isFeatured: true,
    },
    {
      title: 'Watch video ads and earn',
      description: 'Watch short video advertisements and provide feedback. Quick and easy!',
      taskType: 'VIDEO',
      payout: 0.25,
      category: 'video-watching',
      country: 'GH',
      estimatedTime: 2,
    },
    {
      title: 'Sign up for a new email service',
      description: 'Create a new account on our partner platform. No purchase required.',
      taskType: 'SIGNUP',
      payout: 1.00,
      category: 'signups',
      country: 'NG',
      estimatedTime: 3,
      isFeatured: true,
    },
    {
      title: 'Follow our client on Instagram',
      description: 'Follow their Instagram account and send a screenshot as proof.',
      taskType: 'SOCIAL_FOLLOW',
      payout: 0.50,
      category: 'social-media',
      country: 'ZA',
      estimatedTime: 1,
    },
    {
      title: 'Write a Google review for a local business',
      description: 'Write an authentic review (50+ words) for a business in your area.',
      taskType: 'REVIEW',
      payout: 2.00,
      category: 'reviews',
      country: 'KE',
      estimatedTime: 5,
      isFeatured: true,
    },
    {
      title: 'Complete data entry for 10 products',
      description: 'Enter product information into our database. Details provided after acceptance.',
      taskType: 'DATA_ENTRY',
      payout: 3.00,
      category: 'data-entry',
      country: null,
      estimatedTime: 15,
    },
    {
      title: 'Label images for AI training',
      description: 'Categorize images into predefined categories. Training provided.',
      taskType: 'IMAGE_LABEL',
      payout: 2.50,
      category: 'ai-training',
      country: null,
      estimatedTime: 10,
    },
  ];

  for (const task of sampleTasks) {
    await prisma.task.create({
      data: {
        title: task.title,
        description: task.description,
        taskType: task.taskType as never,
        payout: task.payout,
        category: task.category,
        country: task.country,
        estimatedTime: task.estimatedTime,
        isFeatured: task.isFeatured || false,
        source: 'INTERNAL',
        status: 'ACTIVE',
      },
    });
  }

  console.log('Created sample tasks');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  await prisma.user.upsert({
    where: { email: 'admin@afrigig.com' },
    update: {},
    create: {
      email: 'admin@afrigig.com',
      username: 'admin',
      password: hashedPassword,
      role: 'ADMIN',
      country: 'NG',
      referralCode: 'ADMIN001',
    },
  });

  console.log('Created admin user');

  // Create demo user
  const demoPassword = await bcrypt.hash('demo1234', 12);
  await prisma.user.upsert({
    where: { email: 'demo@afrigig.com' },
    update: {},
    create: {
      email: 'demo@afrigig.com',
      username: 'demouser',
      password: demoPassword,
      role: 'USER',
      country: 'NG',
      balance: 10.00,
      lifetimeEarnings: 25.00,
      totalTasks: 15,
      referralCode: 'DEMO1234',
    },
  });

  console.log('Created demo user');

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
