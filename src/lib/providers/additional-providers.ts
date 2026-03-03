// Additional Task Providers for AfriGig
// More high-payout sources for African users

import { TaskOffer } from './types';

// Hideout TV - Video watching rewards
export async function getHideoutTVTasks(country?: string): Promise<TaskOffer[]> {
  const countries = country ? [country.toUpperCase(), 'GLOBAL'] : ['NG', 'KE', 'GH', 'ZA', 'RW', 'UG'];
  
  const tasks: TaskOffer[] = [
    {
      id: 'hideout_1',
      title: 'Watch Travel Videos',
      description: 'Watch short travel videos and earn rewards',
      payout: 0.15,
      category: 'video-watching',
      countries: countries as any,
      provider: 'HideoutTV',
      difficulty: 'easy',
      estimatedTime: '3 min',
      requirements: ['Must watch full video'],
    },
    {
      id: 'hideout_2',
      title: 'Watch Product Reviews',
      description: 'Watch product review videos and earn',
      payout: 0.20,
      category: 'video-watching',
      countries: countries as any,
      provider: 'HideoutTV',
      difficulty: 'easy',
      estimatedTime: '5 min',
      requirements: ['Complete video playback'],
    },
    {
      id: 'hideout_3',
      title: 'Watch Entertainment Clips',
      description: 'Watch entertaining video clips',
      payout: 0.10,
      category: 'video-watching',
      countries: countries as any,
      provider: 'HideoutTV',
      difficulty: 'easy',
      estimatedTime: '2 min',
      requirements: ['Ad must play fully'],
    },
  ];

  return tasks;
}

// BitLabs - Survey provider
export async function getBitLabsTasks(country?: string): Promise<TaskOffer[]> {
  const countries = country ? [country.toUpperCase()] : ['NG', 'KE', 'GH', 'RW', 'UG'];
  
  const tasks: TaskOffer[] = [
    {
      id: 'bitlabs_1',
      title: 'Consumer Opinion Survey',
      description: 'Share your opinions on consumer products',
      payout: 1.50,
      category: 'surveys',
      countries: countries as any,
      provider: 'BitLabs',
      difficulty: 'medium',
      estimatedTime: '15 min',
      requirements: ['18+ years old', 'Complete profile'],
    },
    {
      id: 'bitlabs_2',
      title: 'Tech Usage Survey',
      description: 'Survey about technology usage habits',
      payout: 2.00,
      category: 'surveys',
      countries: countries as any,
      provider: 'BitLabs',
      difficulty: 'medium',
      estimatedTime: '20 min',
      requirements: ['Tech enthusiast'],
    },
    {
      id: 'bitlabs_3',
      title: 'Shopping Habits Survey',
      description: 'Your shopping and spending habits',
      payout: 1.25,
      category: 'surveys',
      countries: countries as any,
      provider: 'BitLabs',
      difficulty: 'easy',
      estimatedTime: '10 min',
      requirements: [],
    },
  ];

  return tasks;
}

// Pollfish - Mobile surveys
export async function getPollfishTasks(country?: string): Promise<TaskOffer[]> {
  const tasks: TaskOffer[] = [
    {
      id: 'pollfish_1',
      title: 'Mobile User Survey',
      description: 'Quick survey about mobile app usage',
      payout: 0.75,
      category: 'surveys',
      countries: ['RW', 'UG', 'KE', 'GH', 'NG', 'ZA'] as any,
      provider: 'Pollfish',
      difficulty: 'easy',
      estimatedTime: '5 min',
      requirements: ['Mobile device'],
    },
    {
      id: 'pollfish_2',
      title: 'Brand Perception Survey',
      description: 'Your perception of various brands',
      payout: 1.00,
      category: 'surveys',
      countries: ['RW', 'UG', 'KE', 'GH', 'NG', 'ZA'] as any,
      provider: 'Pollfish',
      difficulty: 'easy',
      estimatedTime: '8 min',
      requirements: [],
    },
  ];

  return tasks;
}

// Revenue Universe (RevU)
export async function getRevUTasks(country?: string): Promise<TaskOffer[]> {
  const countries = country ? [country.toUpperCase()] : ['NG', 'KE', 'GH', 'RW'];
  
  const tasks: TaskOffer[] = [
    {
      id: 'reveu_1',
      title: 'App Installation',
      description: 'Install and try a new gaming app',
      payout: 0.50,
      category: 'app-installs',
      countries: countries as any,
      provider: 'RevU',
      difficulty: 'easy',
      estimatedTime: '3 min',
      requirements: ['New device required'],
    },
    {
      id: 'reveu_2',
      title: 'Account Registration',
      description: 'Create an account on partner site',
      payout: 0.75,
      category: 'signups',
      countries: countries as any,
      provider: 'RevU',
      difficulty: 'easy',
      estimatedTime: '5 min',
      requirements: ['Valid email'],
    },
    {
      id: 'reveu_3',
      title: 'Quiz Completion',
      description: 'Answer quiz questions',
      payout: 0.30,
      category: 'surveys',
      countries: countries as any,
      provider: 'RevU',
      difficulty: 'easy',
      estimatedTime: '3 min',
      requirements: [],
    },
  ];

  return tasks;
}

// AdScend Media
export async function getAdScendTasks(country?: string): Promise<TaskOffer[]> {
  const countries = country ? [country.toUpperCase(), 'GLOBAL'] : ['NG', 'KE', 'GH', 'ZA', 'RW', 'UG'];
  
  const tasks: TaskOffer[] = [
    {
      id: 'adscend_1',
      title: 'Watch Video Ads',
      description: 'Watch short video advertisements',
      payout: 0.08,
      category: 'video-watching',
      countries: countries as any,
      provider: 'AdScend',
      difficulty: 'easy',
      estimatedTime: '1 min',
      requirements: [],
    },
    {
      id: 'adscend_2',
      title: 'Complete Offer',
      description: 'Complete various partner offers',
      payout: 1.00,
      category: 'offers',
      countries: countries as any,
      provider: 'AdScend',
      difficulty: 'medium',
      estimatedTime: '10 min',
      requirements: ['Follow instructions'],
    },
  ];

  return tasks;
}

// Peanut Labs
export async function getPeanutLabsTasks(country?: string): Promise<TaskOffer[]> {
  const tasks: TaskOffer[] = [
    {
      id: 'peanut_1',
      title: 'Health & Wellness Survey',
      description: 'Survey about health habits',
      payout: 1.75,
      category: 'surveys',
      countries: ['KE', 'GH', 'NG', 'ZA'] as any,
      provider: 'PeanutLabs',
      difficulty: 'medium',
      estimatedTime: '12 min',
      requirements: ['18+ years old'],
    },
    {
      id: 'peanut_2',
      title: 'Finance Survey',
      description: 'Financial services survey',
      payout: 2.50,
      category: 'surveys',
      countries: ['KE', 'GH', 'NG', 'ZA'] as any,
      provider: 'PeanutLabs',
      difficulty: 'medium',
      estimatedTime: '15 min',
      requirements: [],
    },
  ];

  return tasks;
}

// Wan Games (Gaming offers)
export async function getWanGamesTasks(country?: string): Promise<TaskOffer[]> {
  const countries = country ? [country.toUpperCase()] : ['NG', 'KE', 'GH', 'ZA', 'RW'];
  
  const tasks: TaskOffer[] = [
    {
      id: 'wangames_1',
      title: 'Play Mobile Game',
      description: 'Download and reach level 5 in game',
      payout: 0.75,
      category: 'gaming',
      countries: countries as any,
      provider: 'WanGames',
      difficulty: 'easy',
      estimatedTime: '15 min',
      requirements: ['New game install'],
    },
    {
      id: 'wangames_2',
      title: 'Game Achievement',
      description: 'Complete achievement in mobile game',
      payout: 1.25,
      category: 'gaming',
      countries: countries as any,
      provider: 'WanGames',
      difficulty: 'medium',
      estimatedTime: '20 min',
      requirements: ['Reach specific level'],
    },
  ];

  return tasks;
}

// All provider tasks combined
export async function getAllProviderTasks(country?: string): Promise<TaskOffer[]> {
  const [
    hideoutTasks,
    bitlabsTasks,
    pollfishTasks,
    revuTasks,
    adscendTasks,
    peanutTasks,
    wanGamesTasks,
  ] = await Promise.allSettled([
    getHideoutTVTasks(country),
    getBitLabsTasks(country),
    getPollfishTasks(country),
    getRevUTasks(country),
    getAdScendTasks(country),
    getPeanutLabsTasks(country),
    getWanGamesTasks(country),
  ]);

  const allTasks: TaskOffer[] = [];

  if (hideoutTasks.status === 'fulfilled') allTasks.push(...hideoutTasks.value);
  if (bitlabsTasks.status === 'fulfilled') allTasks.push(...bitlabsTasks.value);
  if (pollfishTasks.status === 'fulfilled') allTasks.push(...pollfishTasks.value);
  if (revuTasks.status === 'fulfilled') allTasks.push(...revuTasks.value);
  if (adscendTasks.status === 'fulfilled') allTasks.push(...adscendTasks.value);
  if (peanutTasks.status === 'fulfilled') allTasks.push(...peanutTasks.value);
  if (wanGamesTasks.status === 'fulfilled') allTasks.push(...wanGamesTasks.value);

  // Sort by payout (highest first)
  return allTasks.sort((a, b) => b.payout - a.payout);
}

// Provider status/health (mock)
export const PROVIDER_STATUS = {
  hideouttv: { status: 'active', latency: 120, fillRate: 0.85 },
  bitlabs: { status: 'active', latency: 200, fillRate: 0.72 },
  pollfish: { status: 'active', latency: 150, fillRate: 0.68 },
  revenu: { status: 'active', latency: 100, fillRate: 0.80 },
  adscend: { status: 'active', latency: 80, fillRate: 0.90 },
  peanutlabs: { status: 'active', latency: 180, fillRate: 0.65 },
  wangames: { status: 'active', latency: 140, fillRate: 0.75 },
};
