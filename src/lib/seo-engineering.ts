// Engineering-Level SEO Module for AfriGig
// Advanced technical SEO features for maximum search visibility

import { Metadata } from 'next';

// ============================================
// ADVANCED STRUCTURED DATA (JSON-LD)
// ============================================

// 1. WebApplication Schema for task pages
export const generateWebApplicationSchema = (appName: string, url: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: appName,
  url,
  description: 'Micro-task platform for earning money online in Africa',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, Android, iOS',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  browserRequirements: 'Requires JavaScript',
});

// 2. Service Schema for task marketplace
export const generateServiceSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AfriGig Micro-Task Service',
  description: 'Complete micro-tasks, surveys, and offers to earn money in Africa',
  serviceType: 'Gig Work Platform',
  provider: {
    '@type': 'Organization',
    name: 'AfriGig',
    url: 'https://afrigig.com',
  },
  areaServed: [
    { '@type': 'Country', name: 'Nigeria' },
    { '@type': 'Country', name: 'Kenya' },
    { '@type': 'Country', name: 'Ghana' },
    { '@type': 'Country', name: 'South Africa' },
    { '@type': 'Country', name: 'Rwanda' },
    { '@type': 'Country', name: 'Uganda' },
  ],
  audience: {
    '@type': 'Audience',
    audienceType: 'Freelancers, Gig Workers',
  },
});

// 3. HowTo Schema for earning guides
export const generateHowToSchema = (steps: Array<{ name: string; text: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Earn Money on AfriGig',
  description: 'Step-by-step guide to earning money through micro-tasks',
  totalTime: 'PT10M',
  step: steps.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step.name,
    text: step.text,
  })),
});

// 4. QAPage Schema for FAQ (enhanced)
export const generateQASchema = (questions: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'QAPage',
  mainEntity: questions.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: q.answer,
    },
  })),
});

// 5. Review Schema for testimonials
export const generateReviewSchema = (reviews: Array<{
  author: string;
  rating: number;
  review: string;
  date: string;
}>) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'AfriGig',
  description: 'Micro-task platform for Africa',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: reviews.length.toString(),
  },
  review: reviews.map((r) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: r.author },
    reviewRating: { '@type': 'Rating', ratingValue: r.rating.toString() },
    reviewBody: r.review,
    datePublished: r.date,
  })),
});

// ============================================
// HREFLANG CONFIGURATION
// ============================================

export const hreflangConfig = {
  default: 'https://microgig.com',
  languages: {
    en: 'https://microgig.com',
    'en-GB': 'https://microgig.com/en-gb',
    fr: 'https://microgig.com/fr',
    sw: 'https://microgig.com/sw', // Swahili
  },
  regions: {
    NG: 'https://microgig.com/ng',
    KE: 'https://microgig.com/ke',
    GH: 'https://microgig.com/gh',
    ZA: 'https://microgig.com/za',
    RW: 'https://microgig.com/rw',
    UG: 'https://microgig.com/ug',
  },
};

export function generateHreflangHeaders(): Record<string, string> {
  const headers: Record<string, string> = {};
  
  // Add language variants
  Object.entries(hreflangConfig.languages).forEach(([lang, url]) => {
    headers[`${lang}`] = url;
    headers[`x-default`] = url;
  });
  
  return headers;
}

// ============================================
// CANONICAL URL GENERATION
// ============================================

export function generateCanonicalUrl(
  path: string,
  options?: {
    language?: string;
    country?: string;
  }
): string {
  const baseUrl = 'https://microgig.com';
  let url = `${baseUrl}${path}`;
  
  if (options?.language) {
    url += `?lang=${options.language}`;
  }
  
  if (options?.country) {
    url += `${url.includes('?') ? '&' : '?'}country=${options.country}`;
  }
  
  return url;
}

// ============================================
// META TAG GENERATORS
// ============================================

export interface SEOOptions {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export function generateMetaTags(options: SEOOptions): Metadata {
  const {
    title,
    description,
    keywords = [],
    image = '/og-image.png',
    url = '/',
    type = 'website',
  } = options;
  
  const siteName = 'AfriGig';
  const fullUrl = `https://afrigig.com${url}`;
  
  return {
    title,
    description,
    keywords: [...keywords, 'earn money online', 'micro tasks', 'Africa'].join(', '),
    
    // Canonical URL
    alternates: {
      canonical: fullUrl,
      languages: {
        'en-US': fullUrl,
        'en-GB': `${fullUrl}?lang=en-gb`,
        'fr': `${fullUrl}?lang=fr`,
      },
    },
    
    // OpenGraph
    openGraph: {
      type,
      url: fullUrl,
      title,
      description,
      siteName,
      locale: 'en_US',
      alternateLocale: ['en_GB', 'fr_FR'],
      images: [
        {
          url: `https://afrigig.com${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    
    // Twitter
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://afrigig.com${image}`],
      creator: '@afrigig',
      site: '@afrigig',
    },
    
    // Robots
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

// ============================================
// INTERNAL LINKING STRATEGY
// ============================================

export const INTERNAL_LINKS = {
  // Primary navigation
  nav: [
    { href: '/', text: 'Home', priority: 'high' },
    { href: '/tasks', text: 'Browse Tasks', priority: 'high' },
    { href: '/dashboard', text: 'Dashboard', priority: 'high' },
    { href: '/leaderboard', text: 'Leaderboard', priority: 'medium' },
    { href: '/faq', text: 'FAQ', priority: 'medium' },
    { href: '/contact', text: 'Contact', priority: 'low' },
  ],
  
  // Footer links
  footer: [
    { href: '/about', text: 'About Us' },
    { href: '/how-it-works', text: 'How It Works' },
    { href: '/safety', text: 'Safety & Security' },
    { href: '/terms', text: 'Terms of Service' },
    { href: '/privacy', text: 'Privacy Policy' },
    { href: '/cookies', text: 'Cookie Policy' },
  ],
  
  // Country pages
  countries: [
    { href: '/tasks/nigeria', text: 'Nigeria', flag: '🇳🇬' },
    { href: '/tasks/kenya', text: 'Kenya', flag: '🇰🇪' },
    { href: '/tasks/ghana', text: 'Ghana', flag: '🇬🇭' },
    { href: '/tasks/south-africa', text: 'South Africa', flag: '🇿🇦' },
    { href: '/tasks/rwanda', text: 'Rwanda', flag: '🇷🇼' },
    { href: '/tasks/uganda', text: 'Uganda', flag: '🇺🇬' },
  ],
  
  // Category pages
  categories: [
    { href: '/tasks/category/surveys', text: 'Surveys' },
    { href: '/tasks/category/app-installs', text: 'App Installs' },
    { href: '/tasks/category/video-watching', text: 'Watch Videos' },
    { href: '/tasks/category/signups', text: 'Sign Ups' },
    { href: '/tasks/category/social-media', text: 'Social Media' },
    { href: '/tasks/category/data-entry', text: 'Data Entry' },
  ],
};

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

export const PERFORMANCE_CONFIG = {
  // Core Web Vitals targets
  lcp: 2500, // Largest Contentful Paint (ms)
  fid: 100, // First Input Delay (ms)
  cls: 0.1, // Cumulative Layout Shift
  
  // Resource hints
  preloadFonts: [
    '/fonts/inter-var.woff2',
    '/fonts/poppins-var.woff2',
  ],
  
  // Critical CSS paths
  criticalCss: [
    '/styles/critical.css',
  ],
  
  // Image optimization
  imageFormats: ['image/avif', 'image/webp'],
  imageSizes: [640, 750, 828, 1080, 1200, 1920],
};

// ============================================
// SCHEMA.ORG MARKUP FOR DIFFERENT CONTENT TYPES
// ============================================

export const CONTENT_TYPE_SCHEMAS = {
  // Homepage
  homepage: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MicroGig',
    url: 'https://microgig.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://microgig.com/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  },
  
  // Task listing page
  taskListing: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Available Tasks',
    description: 'Browse and complete micro-tasks to earn money',
    url: 'https://microgig.com/tasks',
  },
  
  // About page
  about: {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About MicroGig',
    description: 'Learn about MicroGig and our mission to empower African workers',
    url: 'https://microgig.com/about',
  },
  
  // Contact page
  contact: {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact MicroGig',
    description: 'Get in touch with our support team',
    url: 'https://microgig.com/contact',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-555-5555',
      contactType: 'customer service',
      availableLanguage: ['English', 'French', 'Swahili'],
    },
  },
};

// ============================================
// SEO AUDIT CHECKLIST
// ============================================

export const SEO_CHECKLIST = {
  // On-page SEO
  onPage: [
    { item: 'Unique title tag for each page', status: 'required' },
    { item: 'Meta description for each page', status: 'required' },
    { item: 'Single H1 tag per page', status: 'required' },
    { item: 'Proper heading hierarchy (H1-H6)', status: 'required' },
    { item: 'Alt text for all images', status: 'required' },
    { item: 'Internal linking strategy', status: 'required' },
    { item: 'XML sitemap', status: 'required' },
    { item: 'Robots.txt file', status: 'required' },
    { item: 'Canonical URLs', status: 'required' },
    { item: 'SSL certificate', status: 'required' },
  ],
  
  // Technical SEO
  technical: [
    { item: 'Page speed < 3 seconds', status: 'required' },
    { item: 'Mobile-friendly design', status: 'required' },
    { item: 'Structured data (JSON-LD)', status: 'required' },
    { item: 'Hreflang for multilingual', status: 'recommended' },
    { item: 'AMP pages (optional)', status: 'optional' },
    { item: 'Core Web Vitals pass', status: 'required' },
  ],
  
  // Off-page SEO
  offPage: [
    { item: 'Google Search Console', status: 'required' },
    { item: 'Bing Webmaster Tools', status: 'recommended' },
    { item: 'Backlink strategy', status: 'required' },
    { item: 'Social signals', status: 'recommended' },
    { item: 'Brand mentions', status: 'recommended' },
  ],
  
  // Content SEO
  content: [
    { item: 'High-quality, unique content', status: 'required' },
    { item: 'Keyword research', status: 'required' },
    { item: 'Content freshness', status: 'required' },
    { item: 'FAQ sections', status: 'recommended' },
    { item: 'Local content for each country', status: 'recommended' },
  ],
};
