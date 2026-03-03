// Gamification and Engagement features for AfriGig

export interface UserStats {
  level: number;
  points: number;
  streak: number;
  totalTasks: number;
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  reward: number;
}

// Level system
export const LEVELS = [
  { level: 1, name: 'Beginner', minPoints: 0, badge: '🌱' },
  { level: 2, name: 'Apprentice', minPoints: 100, badge: '⭐' },
  { level: 3, name: 'Worker', minPoints: 300, badge: '💼' },
  { level: 4, name: 'Specialist', minPoints: 600, badge: '🎯' },
  { level: 5, name: 'Expert', minPoints: 1000, badge: '🏆' },
  { level: 6, name: 'Master', minPoints: 2000, badge: '👑' },
  { level: 7, name: 'Legend', minPoints: 5000, badge: '🔥' },
  { level: 8, name: 'Champion', minPoints: 10000, badge: '💎' },
  { level: 9, name: 'Titan', minPoints: 25000, badge: '⚡' },
  { level: 10, name: 'Ultimate', minPoints: 50000, badge: '🌟' },
];

// Achievements
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_task', name: 'First Steps', description: 'Complete your first task', icon: '🎉', reward: 10 },
  { id: 'ten_tasks', name: 'Getting Started', description: 'Complete 10 tasks', icon: '🚀', reward: 25 },
  { id: 'fifty_tasks', name: 'Task Master', description: 'Complete 50 tasks', icon: '🏅', reward: 100 },
  { id: 'hundred_tasks', name: 'Century Club', description: 'Complete 100 tasks', icon: '💯', reward: 250 },
  { id: 'streak_7', name: 'Week Warrior', description: '7-day login streak', icon: '🔥', reward: 50 },
  { id: 'streak_30', name: 'Monthly Champion', description: '30-day login streak', icon: '👑', reward: 200 },
  { id: 'referral_5', name: 'Team Builder', description: 'Refer 5 users', icon: '🤝', reward: 100 },
  { id: 'referral_25', name: 'Network King', description: 'Refer 25 users', icon: '👑', reward: 500 },
  { id: 'earn_100', name: 'Hundred Club', description: 'Earn $100 total', icon: '💰', reward: 100 },
  { id: 'earn_500', name: 'Money Maker', description: 'Earn $500 total', icon: '💵', reward: 250 },
  { id: 'earn_1000', name: 'Big Earner', description: 'Earn $1000 total', icon: '💎', reward: 500 },
  { id: 'social_10', name: 'Social Star', description: 'Complete 10 social tasks', icon: '⭐', reward: 30 },
  { id: 'survey_10', name: 'Survey Pro', description: 'Complete 10 surveys', icon: '📊', reward: 50 },
  { id: 'early_bird', name: 'Early Bird', description: 'Complete 5 tasks before 8 AM', icon: '🌅', reward: 25 },
  { id: 'night_owl', name: 'Night Owl', description: 'Complete 5 tasks after 10 PM', icon: '🦉', reward: 25 },
];

// Daily rewards
export const DAILY_REWARDS = [
  { day: 1, reward: 0.10, bonus: false },
  { day: 2, reward: 0.15, bonus: false },
  { day: 3, reward: 0.20, bonus: false },
  { day: 4, reward: 0.25, bonus: false },
  { day: 5, reward: 0.30, bonus: false },
  { day: 6, reward: 0.40, bonus: false },
  { day: 7, reward: 1.00, bonus: true }, // Big bonus!
];

// Spin wheel rewards
export const SPIN_WHEEL_REWARDS = [
  { reward: 0.01, weight: 30 },
  { reward: 0.05, weight: 25 },
  { reward: 0.10, weight: 20 },
  { reward: 0.25, weight: 12 },
  { reward: 0.50, weight: 7 },
  { reward: 1.00, weight: 4 },
  { reward: 2.00, weight: 2 },
];

// Calculate level from points
export function calculateLevel(points: number): { level: number; name: string; badge: string; progress: number; nextLevel: { name: string; points: number } | null } {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (points >= LEVELS[i].minPoints) {
      const currentLevel = LEVELS[i];
      const nextLevel = LEVELS[i + 1];
      
      let progress = 0;
      if (nextLevel) {
        const pointsInLevel = points - currentLevel.minPoints;
        const pointsNeeded = nextLevel.minPoints - currentLevel.minPoints;
        progress = Math.min(100, (pointsInLevel / pointsNeeded) * 100);
      }
      
      return {
        level: currentLevel.level,
        name: currentLevel.name,
        badge: currentLevel.badge,
        progress: Math.round(progress),
        nextLevel: nextLevel ? { name: nextLevel.name, points: nextLevel.minPoints } : null,
      };
    }
  }
  
  return { level: 1, name: LEVELS[0].name, badge: LEVELS[0].badge, progress: 0, nextLevel: { name: LEVELS[1].name, points: LEVELS[1].minPoints } };
}

// Calculate points from task
export function calculateTaskPoints(payout: number, taskType: string): number {
  const basePoints = Math.floor(payout * 10);
  
  // Bonus for different task types
  const multipliers: Record<string, number> = {
    SURVEY: 1.5,
    IMAGE_LABEL: 1.3,
    DATA_ENTRY: 1.2,
    TRANSLATION: 1.3,
    VIDEO: 1.1,
    REVIEW: 1.2,
    SOCIAL_FOLLOW: 1.0,
    SOCIAL_LIKE: 0.8,
    APP_INSTALL: 1.0,
    SIGNUP: 1.1,
    OTHER: 1.0,
  };
  
  const multiplier = multipliers[taskType] || 1;
  return Math.floor(basePoints * multiplier);
}

// Streak bonus calculation
export function calculateStreakBonus(streak: number): number {
  if (streak >= 30) return 0.50;
  if (streak >= 14) return 0.30;
  if (streak >= 7) return 0.20;
  if (streak >= 3) return 0.10;
  return 0;
}

// Spin wheel selection
export function spinWheel(): number {
  const totalWeight = SPIN_WHEEL_REWARDS.reduce((sum, r) => sum + r.weight, 0);
  let random = Math.random() * totalWeight;
  
  for (const item of SPIN_WHEEL_REWARDS) {
    random -= item.weight;
    if (random <= 0) {
      return item.reward;
    }
  }
  
  return SPIN_WHEEL_REWARDS[0].reward;
}

// Rwanda-specific task categories
export const RWANDA_TASK_CATEGORIES = [
  { id: 'mobile-money-rw', name: 'Mobile Money Tasks', icon: '📱', keywords: ['mtn', 'airtel', 'mobile money', 'momo'] },
  { id: 'local-apps-rw', name: 'Local App Reviews', icon: '⭐', keywords: ['app review', 'play store', 'app store'] },
  { id: 'transport-rw', name: 'Transport & Delivery', icon: '🚗', keywords: ['uber', 'safe', 'yego'] },
  { id: 'food-rw', name: 'Food Delivery', icon: '🍕', keywords: ['order', 'delivery', 'restaurant'] },
  { id: 'telecom-rw', name: 'Telecom Tasks', icon: '📡', keywords: ['airtel', 'mtn', 'telecom'] },
  { id: 'local-business-rw', name: 'Local Business', icon: '🏪', keywords: ['shop', 'business', 'kigali'] },
  { id: 'social-rw', name: 'Social Media RW', icon: '📱', keywords: ['follow', 'like', 'share'] },
  { id: 'surveys-rw', name: 'Surveys RW', icon: '📝', keywords: ['survey', 'questionnaire'] },
];

// Competition beating strategies
export const ENGAGEMENT_STRATEGIES = {
  // Daily check-in (like TikTok)
  dailyCheckin: {
    enabled: true,
    rewards: DAILY_REWARDS,
    streakBonus: true,
  },
  
  // Spin wheel (like Blitz)
  spinWheel: {
    enabled: true,
    dailySpins: 3,
    rewards: SPIN_WHEEL_REWARDS,
    adSupported: true,
  },
  
  // Referral contest
  referralContest: {
    enabled: true,
    topReferrerBonus: 50, // $50 for top referrer
    prizePool: 200, // Total prize pool
    period: 'weekly',
  },
  
  // Leaderboards
  leaderboards: {
    enabled: true,
    types: ['daily', 'weekly', 'monthly', 'allTime'],
    rewards: [10, 5, 2, 1], // Top 4 rewards
  },
  
  // Push notifications
  notifications: {
    newTaskAlerts: true,
    streakReminders: true,
    bonusEvents: true,
    leaderboardUpdates: true,
  },
  
  // Earnings boost events
  boostEvents: {
    happyHour: { days: ['saturday', 'sunday'], bonus: 1.5 },
    doublePoints: { days: ['wednesday'], multiplier: 2 },
    specialEvents: true,
  },
};
