// Additional Africa-specific providers and task sources

// These are real and mock providers for the African market
// In production, you would integrate with actual APIs

export interface AfricaProvider {
  id: string;
  name: string;
  countries: string[];
  types: string[];
  averagePayout: number;
}

export const AFRICA_PROVIDERS: AfricaProvider[] = [
  // Rwanda-focused
  {
    id: 'rwa-mtn',
    name: 'MTN Rwanda',
    countries: ['RW'],
    types: ['APP_INSTALL', 'SURVEY', 'SIGNUP'],
    averagePayout: 0.75,
  },
  {
    id: 'rwa-airtel',
    name: 'Airtel Rwanda',
    countries: ['RW'],
    types: ['MOBILE_MONEY', 'SURVEY', 'APP_INSTALL'],
    averagePayout: 0.60,
  },
  {
    id: 'rwa-tigo',
    name: 'Tigo Rwanda',
    countries: ['RW'],
    types: ['MOBILE_MONEY', 'SURVEY'],
    averagePayout: 0.50,
  },
  {
    id: 'kigali-apps',
    name: 'Kigali Apps',
    countries: ['RW'],
    types: ['APP_REVIEW', 'LOCAL_TESTING', 'BETA_TEST'],
    averagePayout: 1.50,
  },
  // Kenya-focused
  {
    id: 'ken-mpesa',
    name: 'M-Pesa Services',
    countries: ['KE'],
    types: ['MOBILE_MONEY', 'SURVEY', 'APP_INSTALL'],
    averagePayout: 0.80,
  },
  {
    id: 'ken-airtel',
    name: 'Airtel Kenya',
    countries: ['KE'],
    types: ['MOBILE_MONEY', 'SURVEY', 'SIGNUP'],
    averagePayout: 0.70,
  },
  {
    id: 'ken-safaricom',
    name: 'Safaricom',
    countries: ['KE'],
    types: ['APP_INSTALL', 'DATA_ENTRY', 'BETA_TEST'],
    averagePayout: 1.00,
  },
  // Nigeria-focused
  {
    id: 'ng-mtn',
    name: 'MTN Nigeria',
    countries: ['NG'],
    types: ['MOBILE_MONEY', 'SURVEY', 'APP_INSTALL'],
    averagePayout: 0.65,
  {
    id: 'ng-airtel',
    name: 'Airtel Nigeria',
    countries: ['NG'],
    types: ['MOBILE_MONEY', 'SURVEY', 'SIGNUP'],
    averagePayout: 0.55,
  },
  {
    id: 'ng-glo',
    name: 'Glo Nigeria',
    countries: ['NG'],
    types: ['MOBILE_MONEY', 'APP_INSTALL'],
    averagePayout: 0.45,
  },
  // Ghana-focused
  {
    id: 'gh-mtn',
    name: 'MTN Ghana',
    countries: ['GH'],
    types: ['MOBILE_MONEY', 'SURVEY', 'APP_INSTALL'],
    averagePayout: 0.70,
  },
  {
    id: 'gh-airtel',
    name: 'AirtelTigo Ghana',
    countries: ['GH'],
    types: ['MOBILE_MONEY', 'SURVEY'],
    averagePayout: 0.55,
  },
  // Uganda-focused
  {
    id: 'ug-mtn',
    name: 'MTN Uganda',
    countries: ['UG'],
    types: ['MOBILE_MONEY', 'SURVEY', 'APP_INSTALL'],
    averagePayout: 0.50,
  },
  {
    id: 'ug-airtel',
    name: 'Airtel Uganda',
    countries: ['UG'],
    types: ['MOBILE_MONEY', 'SURVEY'],
    averagePayout: 0.45,
  },
];

// Rwanda-specific tasks (mock data - in production these come from APIs)
export const RWANDA_TASKS = [
  {
    title: 'Download and try MTN Rwanda App',
    description: 'Download the MTN Rwanda app, create an account, and take a screenshot of your dashboard.',
    payout: 0.75,
    country: 'RW',
    category: 'app-install',
    taskType: 'APP_INSTALL',
    estimatedTime: 5,
    provider: 'rwa-mtn',
  },
  {
    title: 'Complete MTN Rwanda Survey',
    description: 'Share your feedback about mobile data services in Rwanda.',
    payout: 1.00,
    country: 'RW',
    category: 'surveys',
    taskType: 'SURVEY',
    estimatedTime: 8,
    provider: 'rwa-mtn',
  },
  {
    title: 'Review Kigali Restaurant on Google',
    description: 'Write a genuine review for a local restaurant in Kigali.',
    payout: 1.50,
    country: 'RW',
    category: 'reviews',
    taskType: 'REVIEW',
    estimatedTime: 5,
    provider: 'kigali-apps',
  },
  {
    title: 'Test Beta App - Ride Hailing',
    description: 'Try the new Yego Moto beta app and provide feedback.',
    payout: 2.00,
    country: 'RW',
    category: 'beta-test',
    taskType: 'OTHER',
    estimatedTime: 10,
    provider: 'kigali-apps',
  },
  {
    title: 'Follow Rwanda Tourism on Instagram',
    description: 'Follow the official Rwanda Tourism Instagram account.',
    payout: 0.30,
    country: 'RW',
    category: 'social',
    taskType: 'SOCIAL_FOLLOW',
    estimatedTime: 1,
    provider: 'rwa-tigo',
  },
  {
    title: 'Register on Airtel Money',
    description: 'Sign up for Airtel Money mobile money service.',
    payout: 0.50,
    country: 'RW',
    category: 'signup',
    taskType: 'SIGNUP',
    estimatedTime: 3,
    provider: 'rwa-airtel',
  },
  {
    title: 'Like Rwanda Development Board Facebook',
    description: 'Like and follow Rwanda Development Board on Facebook.',
    payout: 0.25,
    country: 'RW',
    category: 'social',
    taskType: 'SOCIAL_LIKE',
    estimatedTime: 1,
    provider: 'rwa-tigo',
  },
  {
    title: 'Complete Banking Survey',
    description: 'Answer questions about digital banking in Rwanda.',
    payout: 1.25,
    country: 'RW',
    category: 'surveys',
    taskType: 'SURVEY',
    estimatedTime: 10,
    provider: 'rwa-airtel',
  },
  {
    title: 'Test Local Food Delivery App',
    description: 'Order food from a local restaurant using the app and share feedback.',
    payout: 2.50,
    country: 'RW',
    category: 'food',
    taskType: 'OTHER',
    estimatedTime: 15,
    provider: 'kigali-apps',
  },
  {
    title: 'Review Kigali Gym on Google',
    description: 'Write a review for a local gym in Kigali.',
    payout: 1.00,
    country: 'RW',
    category: 'reviews',
    taskType: 'REVIEW',
    estimatedTime: 5,
    provider: 'kigali-apps',
  },
  {
    title: 'Sign up for Kigali Innovation City',
    description: 'Register your interest in Kigali Innovation City.',
    payout: 0.75,
    country: 'RW',
    category: 'signup',
    taskType: 'SIGNUP',
    estimatedTime: 3,
    provider: 'rwa-tigo',
  },
  {
    title: 'Test Mobile Banking App',
    description: 'Try the new mobile banking app and provide feedback.',
    payout: 1.50,
    country: 'RW',
    category: 'beta-test',
    taskType: 'OTHER',
    estimatedTime: 10,
    provider: 'rwa-airtel',
  },
];

// All Africa tasks combined
export function getAfricaTasks(country?: string): typeof RWANDA_TASKS {
  if (country === 'RW') return RWANDA_TASKS;
  // In production, return tasks for specific country
  return RWANDA_TASKS;
}

// Provider names for display
export const PROVIDER_NAMES: Record<string, string> = {
  'rwa-mtn': 'MTN Rwanda',
  'rwa-airtel': 'Airtel Rwanda',
  'rwa-tigo': 'Tigo Rwanda',
  'kigali-apps': 'Kigali Apps',
  'ken-mpesa': 'M-Pesa Kenya',
  'ken-airtel': 'Airtel Kenya',
  'ken-safaricom': 'Safaricom',
  'ng-mtn': 'MTN Nigeria',
  'ng-airtel': 'Airtel Nigeria',
  'ng-glo': 'Glo Nigeria',
  'gh-mtn': 'MTN Ghana',
  'gh-airtel': 'AirtelTigo',
  'ug-mtn': 'MTN Uganda',
  'ug-airtel': 'Airtel Uganda',
};
