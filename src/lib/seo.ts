// Advanced SEO System for AfriGig
// Built for maximum search visibility

import { Metadata } from 'next';

// Country names for SEO
export const COUNTRIES_SEO = {
  NG: {
    name: 'Nigeria',
    flag: '🇳🇬',
    keywords: 'earn money in Nigeria, online jobs Nigeria, make money Nigeria, survey Nigeria, gig work Nigeria',
    description: 'Earn money online in Nigeria with MicroGig. Complete surveys, install apps, and do micro-tasks. Get paid via M-Pesa, bank transfer, or mobile money.',
  },
  KE: {
    name: 'Kenya',
    flag: '🇰🇪',
    keywords: 'earn money Kenya, online jobs Kenya, make money Kenya, M-Pesa Kenya, gig work Kenya',
    description: 'Earn money online in Kenya with MicroGig. Complete surveys, install apps, and do micro-tasks. Get paid directly to your M-Pesa or bank account.',
  },
  GH: {
    name: 'Ghana',
    flag: '🇬🇭',
    keywords: 'earn money Ghana, online jobs Ghana, make money Ghana, mobile money Ghana',
    description: 'Earn money online in Ghana with MicroGig. Complete surveys, install apps, and do micro-tasks. Get paid via Mobile Money or bank transfer.',
  },
  ZA: {
    name: 'South Africa',
    flag: '🇿🇦',
    keywords: 'earn money South Africa, online jobs SA, make money South Africa',
    description: 'Earn money online in South Africa with MicroGig. Complete surveys, install apps, and do micro-tasks.',
  },
  RW: {
    name: 'Rwanda',
    flag: '🇷🇼',
    keywords: 'earn money Rwanda, online jobs Rwanda, make money Rwanda, MTN Rwanda, Airtel Rwanda',
    description: 'Earn money online in Rwanda with MicroGig. Complete tasks, surveys, and app installs. Get paid via MTN or Airtel Money.',
  },
  UG: {
    name: 'Uganda',
    flag: '🇺🇬',
    keywords: 'earn money Uganda, online jobs Uganda, make money Uganda, MTN Uganda',
    description: 'Earn money online in Uganda with MicroGig. Complete surveys, install apps, and do micro-tasks.',
  },
};

// Task categories SEO
export const CATEGORIES_SEO = {
  surveys: {
    name: 'Surveys',
    keywords: 'paid surveys, online surveys, survey jobs, get paid for surveys, survey apps',
    description: 'Complete paid surveys and earn money. High-paying survey opportunities available daily.',
  },
  'app-installs': {
    name: 'App Installs',
    keywords: 'app install offers, paid app downloads, install apps and earn, mobile app testing',
    description: 'Install apps and earn money. Get paid for trying new mobile applications.',
  },
  'video-watching': {
    name: 'Video Watching',
    keywords: 'watch videos and earn, get paid to watch videos, video ad rewards',
    description: 'Watch videos and earn rewards. High-paying video watch opportunities.',
  },
  signups: {
    name: 'Signups',
    keywords: 'paid signups, register and earn, account creation jobs, referral signups',
    description: 'Create accounts and earn money. Simple signup tasks with instant payments.',
  },
  'social-media': {
    name: 'Social Media Tasks',
    keywords: 'social media tasks, follow and earn, instagram followers, twitter likes',
    description: 'Complete social media tasks and earn. Follow, like, share and get paid.',
  },
  reviews: {
    name: 'Reviews',
    keywords: 'paid reviews, write reviews and earn, google reviews, yelp reviews',
    description: 'Write reviews and earn money. Get paid for your opinions on products and services.',
  },
  'data-entry': {
    name: 'Data Entry',
    keywords: 'data entry jobs, online data entry, work from home data entry',
    description: 'Data entry jobs with competitive pay. Flexible remote work opportunities.',
  },
  'ai-training': {
    name: 'AI Training',
    keywords: 'AI training data, image labeling, data annotation, AI micro tasks',
    description: 'Train AI models and earn. Image labeling and data annotation tasks available.',
  },
};

// Generate dynamic metadata for pages
export function generateTaskPageMetadata(
  country?: string,
  category?: string,
  type?: string
): Metadata {
  const countryData = country ? COUNTRIES_SEO[country as keyof typeof COUNTRIES_SEO] : null;
  const categoryData = category ? CATEGORIES_SEO[category as keyof typeof CATEGORIES_SEO] : null;

  let title = 'AfriGig - Earn Money Online in Africa';
  let description = 'Complete micro-tasks, surveys, and offers to earn money in Africa. Get paid via Mobile Money, Bank Transfer, or Crypto.';
  let keywords = 'earn money online, micro tasks, surveys, Africa, make money, online jobs';

  if (countryData && categoryData) {
    title = `${categoryData.name} in ${countryData.name} | AfriGig`;
    description = `Get paid to do ${categoryData.name.toLowerCase()} in ${countryData.name}. ${countryData.description}`;
    keywords = `${categoryData.keywords}, ${countryData.keywords}, earn money ${countryData.name.toLowerCase()}`;
  } else if (countryData) {
    title = `Earn Money in ${countryData.name} | AfriGig`;
    description = countryData.description;
    keywords = countryData.keywords;
  } else if (categoryData) {
    title = `${categoryData.name} Tasks | Earn Money Online | AfriGig`;
    description = categoryData.description;
    keywords = categoryData.keywords;
  }

  return {
    title,
    description,
    keywords: keywords.split(', '),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_US',
      alternateLocale: ['en_GB', 'fr_FR'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

// JSON-LD Structured Data for Organization
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AfriGig',
  url: 'https://afrigig.com',
  logo: 'https://afrigig.com/logo.png',
  description: 'The leading micro-task platform for Africa. Earn money by completing surveys, installing apps, and finishing micro-tasks.',
  foundingDate: '2024',
  areaServed: {
    '@type': 'Place',
    name: ['Nigeria', 'Kenya', 'Ghana', 'South Africa', 'Rwanda', 'Uganda'],
  },
  serviceType: ['Micro-task marketplace', 'Survey platform', 'Freelance platform'],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'support@afrigig.com',
    contactType: 'customer service',
    availableLanguage: ['English', 'French'],
  },
  sameAs: [
    'https://twitter.com/afrigig',
    'https://facebook.com/afrigig',
    'https://instagram.com/afrigig',
    'https://linkedin.com/company/afrigig',
  ],
};

// JSON-LD for Task Listings
export function generateTaskListingSchema(tasks: Array<{
  id: string;
  title: string;
  description: string;
  payout: number;
  category: string;
  country?: string;
}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Available Tasks',
    numberOfItems: tasks.length,
    itemListElement: tasks.slice(0, 10).map((task, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Offer',
        name: task.title,
        description: task.description,
        price: task.payout,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        category: task.category,
        areaServed: task.country ? {
          '@type': 'Country',
          name: task.country,
        } : undefined,
      },
    })),
  };
}

// JSON-LD for FAQ
export const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I earn money on MicroGig?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sign up for free, browse available tasks, complete them according to the requirements, and earn money. Withdraw your earnings via Mobile Money, Bank Transfer, or Crypto.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum withdrawal amount?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The minimum withdrawal is just $1 for Mobile Money (MTN, Airtel, M-Pesa) and $5 for bank transfers.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which countries are supported?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We support Nigeria, Kenya, Ghana, South Africa, Rwanda, Uganda, Tanzania, and more African countries.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does payment take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Withdrawals are processed within 24-48 hours. Mobile Money transfers are usually instant.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is MicroGig free to use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, MicroGig is completely free to join. There are no registration fees or hidden costs.',
      },
    },
  ],
};

// Breadcrumb schema generator
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// SEO-friendly URLs
export function getTaskUrl(country?: string, category?: string): string {
  const parts = ['https://microgig.com/tasks'];
  if (country) parts.push(country.toLowerCase());
  if (category) parts.push(category.toLowerCase());
  return parts.join('/');
}

// Generate sitemap data
export function generateSitemapData() {
  const staticPages = [
    { url: 'https://microgig.com', changefreq: 'daily', priority: 1.0 },
    { url: 'https://microgig.com/tasks', changefreq: 'hourly', priority: 0.9 },
    { url: 'https://microgig.com/dashboard', changefreq: 'daily', priority: 0.8 },
    { url: 'https://microgig.com/leaderboard', changefreq: 'daily', priority: 0.7 },
    { url: 'https://microgig.com/register', changefreq: 'monthly', priority: 0.6 },
    { url: 'https://microgig.com/login', changefreq: 'monthly', priority: 0.6 },
  ];

  const countryPages = Object.keys(COUNTRIES_SEO).map(country => ({
    url: `https://microgig.com/tasks/${country.toLowerCase()}`,
    changefreq: 'hourly' as const,
    priority: 0.8,
  }));

  const categoryPages = Object.keys(CATEGORIES_SEO).map(category => ({
    url: `https://microgig.com/tasks/category/${category.toLowerCase()}`,
    changefreq: 'hourly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...countryPages, ...categoryPages];
}

// Long-tail keyword suggestions
export const KEYWORD_CLUSTERS = {
  'earn-money-online': [
    'earn money online Africa',
    'legitimate ways to earn money online',
    'best online earning platforms',
    'work from home opportunities Africa',
  ],
  'paid-surveys': [
    'paid surveys in Nigeria',
    'get paid for surveys Kenya',
    'best survey apps Africa',
    'high paying survey sites',
  ],
  'micro-tasks': [
    'micro tasks Africa',
    'small jobs online',
    'easy ways to make money',
    'part time work from home',
  ],
  'mobile-money': [
    'mobile money jobs Africa',
    'M-Pesa earning apps',
    'MTN mobile money earn',
    'Airtel money online jobs',
  ],
};
