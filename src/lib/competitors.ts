// Competitor Analysis Module for AfriGig
// Comprehensive market intelligence and competitive analysis

// Competitor data structure
export interface Competitor {
  id: string;
  name: string;
  url: string;
  strengths: string[];
  weaknesses: string[];
  features: CompetitorFeature[];
  pricing: {
    commission: number;
    minPayout: number;
    payoutMethods: string[];
  };
  traffic: {
    monthlyVisits: number;
    rank: number;
    countries: string[];
  };
  seo: {
    da: number;
    keywords: string[];
    topKeywords: { keyword: string; position: number }[];
  };
}

export interface CompetitorFeature {
  name: string;
  available: boolean;
  quality: 'low' | 'medium' | 'high';
}

// Competitor list
export const COMPETITORS: Competitor[] = [
  {
    id: 'jumptask',
    name: 'JumpTask',
    url: 'https://jumptask.com',
    strengths: [
      'Mobile-first design',
      'Gamification elements',
      'Quick payouts',
      'Global reach',
    ],
    weaknesses: [
      'Limited African focus',
      'Higher competition for tasks',
      'Complex verification process',
    ],
    features: [
      { name: 'Multi-language', available: true, quality: 'high' },
      { name: 'Mobile App', available: true, quality: 'high' },
      { name: 'Daily Bonuses', available: true, quality: 'high' },
      { name: 'Referral System', available: true, quality: 'medium' },
      { name: 'Instant Payouts', available: true, quality: 'high' },
      { name: 'Africa Focus', available: false, quality: 'low' },
    ],
    pricing: {
      commission: 15,
      minPayout: 5,
      payoutMethods: ['PayPal', 'Crypto', 'Bank Transfer'],
    },
    traffic: {
      monthlyVisits: 500000,
      rank: 45000,
      countries: ['US', 'UK', 'India', 'Brazil'],
    },
    seo: {
      da: 45,
      keywords: ['micro tasks', 'earn money online', 'freelance tasks'],
      topKeywords: [
        { keyword: 'earn money online', position: 15 },
        { keyword: 'micro jobs', position: 8 },
        { keyword: 'complete tasks and earn', position: 12 },
      ],
    },
  },
  {
    id: 'sproutgigs',
    name: 'SproutGigs',
    url: 'https://sproutgigs.com',
    strengths: [
      'Simple interface',
      'Social media tasks focus',
      'Low minimum payout',
    ],
    weaknesses: [
      'Limited task variety',
      'Slower payouts',
      'Less automation',
    ],
    features: [
      { name: 'Social Media Tasks', available: true, quality: 'high' },
      { name: 'Easy Signup', available: true, quality: 'high' },
      { name: 'Referral Program', available: true, quality: 'medium' },
      { name: 'Mobile App', available: false, quality: 'low' },
      { name: 'Africa Support', available: true, quality: 'low' },
    ],
    pricing: {
      commission: 20,
      minPayout: 1,
      payoutMethods: ['PayPal', 'Payoneer'],
    },
    traffic: {
      monthlyVisits: 200000,
      rank: 85000,
      countries: ['US', 'Philippines', 'India'],
    },
    seo: {
      da: 35,
      keywords: ['social media tasks', 'micro jobs', 'gig work'],
      topKeywords: [
        { keyword: 'social media tasks', position: 5 },
        { keyword: 'micro jobs online', position: 18 },
      ],
    },
  },
  {
    id: 'ysense',
    name: 'ySense',
    url: 'https://ysense.com',
    strengths: [
      'Multiple offerwalls',
      'Survey focus',
      'Global presence',
      'Established brand',
    ],
    weaknesses: [
      'Complex interface',
      'High competition',
      'Disqualification rates',
    ],
    features: [
      { name: 'Offerwall Integration', available: true, quality: 'high' },
      { name: 'Surveys', available: true, quality: 'high' },
      { name: 'Offers', available: true, quality: 'medium' },
      { name: 'Referral Program', available: true, quality: 'high' },
      { name: 'Mobile App', available: true, quality: 'medium' },
    ],
    pricing: {
      commission: 10,
      minPayout: 10,
      payoutMethods: ['PayPal', 'Payoneer', 'Gift Cards'],
    },
    traffic: {
      monthlyVisits: 1500000,
      rank: 15000,
      countries: ['US', 'UK', 'Germany', 'Australia'],
    },
    seo: {
      da: 65,
      keywords: ['paid surveys', 'earn money', 'online surveys'],
      topKeywords: [
        { keyword: 'paid surveys', position: 3 },
        { keyword: 'earn money online', position: 10 },
      ],
    },
  },
  {
    id: 'clickworker',
    name: 'Clickworker',
    url: 'https://clickworker.com',
    strengths: [
      'AI training tasks',
      'High-quality tasks',
      'Professional image',
    ],
    weaknesses: [
      'Strict qualification',
      'Lower fill rates',
      'Complex registration',
    ],
    features: [
      { name: 'AI Training', available: true, quality: 'high' },
      { name: 'Data Annotation', available: true, quality: 'high' },
      { name: 'UHRS Integration', available: true, quality: 'high' },
      { name: 'Flexible Hours', available: true, quality: 'high' },
    ],
    pricing: {
      commission: 30,
      minPayout: 5,
      payoutMethods: ['PayPal', 'Bank Transfer'],
    },
    traffic: {
      monthlyVisits: 800000,
      rank: 35000,
      countries: ['US', 'Germany', 'UK'],
    },
    seo: {
      da: 55,
      keywords: ['AI training', 'data entry', 'micro tasks'],
      topKeywords: [
        { keyword: 'AI training tasks', position: 2 },
        { keyword: 'work from home', position: 25 },
      ],
    },
  },
];

// Feature comparison matrix
export const FEATURE_MATRIX = {
  // MicroGig features
  ours: {
    name: 'MicroGig',
    features: [
      { name: 'Africa Focus', available: true, quality: 'high' },
      { name: 'Mobile Money Payouts', available: true, quality: 'high' },
      { name: 'Multi-provider Aggregation', available: true, quality: 'high' },
      { name: 'Real-time Tasks', available: true, quality: 'high' },
      { name: 'Gamification', available: true, quality: 'high' },
      { name: 'Referral System', available: true, quality: 'high' },
      { name: 'Anti-cheat System', available: true, quality: 'high' },
      { name: 'Low Minimum Payout ($1)', available: true, quality: 'high' },
      { name: '24/7 Support', available: true, quality: 'medium' },
      { name: 'Local Languages', available: true, quality: 'medium' },
      { name: 'Daily Rewards', available: true, quality: 'high' },
      { name: 'Leaderboards', available: true, quality: 'high' },
      { name: 'Advanced SEO', available: true, quality: 'high' },
    ],
  },
};

// Market opportunities
export const MARKET_OPPORTUNITIES = [
  {
    id: 'africa-first',
    title: 'Africa-First Approach',
    description: 'No major competitor has strong focus on African market',
    impact: 'high',
    competitors: ['jumptask', 'ysense', 'clickworker'],
  },
  {
    id: 'mobile-money',
    title: 'Mobile Money Integration',
    description: 'Direct MTN, Airtel, M-Pesa integration not widely available',
    impact: 'high',
    competitors: ['jumptask', 'sproutgigs'],
  },
  {
    id: 'local-content',
    title: 'Local Language Support',
    description: 'Support for Swahili, French, Portuguese in Africa',
    impact: 'medium',
    competitors: ['all'],
  },
  {
    id: 'instant-payout',
    title: 'Instant Mobile Money Payouts',
    description: 'Real-time payouts to mobile money wallets',
    impact: 'high',
    competitors: ['jumptask', 'sproutgigs'],
  },
  {
    id: 'local-tasks',
    title: 'Local African Tasks',
    description: 'Tasks specific to African businesses and markets',
    impact: 'high',
    competitors: ['all'],
  },
];

// Competitor analysis methods
export function getCompetitorById(id: string): Competitor | undefined {
  return COMPETITORS.find(c => c.id === id);
}

export function compareFeature(featureName: string): {
  competitor: string;
  available: boolean;
  quality: string;
}[] {
  return COMPETITORS.map(c => {
    const feature = c.features.find(f => f.name === featureName);
    return {
      competitor: c.name,
      available: feature?.available || false,
      quality: feature?.quality || 'low',
    };
  });
}

export function getUniqueFeatures(): string[] {
  const ourFeatures = FEATURE_MATRIX.ours.features.filter(f => f.available);
  return ourFeatures.map(f => f.name);
}

export function getCompetitiveAdvantages(): string[] {
  const advantages: string[] = [];
  
  // Check each competitor's weaknesses
  for (const competitor of COMPETITORS) {
    for (const weakness of competitor.weaknesses) {
      if (weakness.toLowerCase().includes('africa')) {
        advantages.push('Strong Africa Focus');
      }
      if (weakness.toLowerCase().includes('payout')) {
        advantages.push('Faster, More Flexible Payouts');
      }
      if (weakness.toLowerCase().includes('interface')) {
        advantages.push('Better User Experience');
      }
    }
  }
  
  // Add our unique strengths
  advantages.push('Mobile Money Integration');
  advantages.push('Local African Tasks');
  advantages.push('Advanced SEO');
  advantages.push('Multi-Provider Aggregation');
  
  return [...new Set(advantages)];
}

export function getSeoStrategy(): {
  targetKeywords: string[];
  contentAngles: string[];
  backlinkTargets: string[];
} {
  return {
    targetKeywords: [
      'earn money online Africa',
      'micro tasks Africa',
      'paid surveys Africa',
      'MTN mobile money jobs',
      'work from home Africa',
      'make money in Rwanda',
      'earn money Kenya',
      'Nigeria online jobs',
      'survey apps Africa',
      'app install rewards Africa',
    ],
    contentAngles: [
      'Complete guide to earning money online in Africa',
      'Best micro-task platforms for African users',
      'How to maximize earnings with mobile money',
      'Local success stories and case studies',
      'Country-specific earning guides',
    ],
    backlinkTargets: [
      'African tech blogs',
      'Business news sites in Africa',
      'Fintech blogs (Flutterwave, Paystack)',
      'Remote work communities',
      'Social media influencers in Africa',
    ],
  };
}
