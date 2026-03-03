import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number | string, currency: string = 'USD'): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatCompactNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - d.getTime()) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return formatDate(d);
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

export function getCountryName(code: string): string {
  const countries: Record<string, string> = {
    NG: 'Nigeria',
    KE: 'Kenya',
    GH: 'Ghana',
    ZA: 'South Africa',
    RW: 'Rwanda',
    UG: 'Uganda',
    TZ: 'Tanzania',
    CI: 'Ivory Coast',
    CM: 'Cameroon',
    SN: 'Senegal',
    ET: 'Ethiopia',
    EG: 'Egypt',
    MA: 'Morocco',
  };
  return countries[code] || code;
}

export function getCountryFlag(code: string): string {
  const flags: Record<string, string> = {
    NG: '🇳🇬',
    KE: '🇰🇪',
    GH: '🇬🇭',
    ZA: '🇿🇦',
    RW: '🇷🇼',
    UG: '🇺🇬',
    TZ: '🇹🇿',
    CI: '🇨🇮',
    CM: '🇨🇲',
    SN: '🇸🇳',
    ET: '🇪🇹',
    EG: '🇪🇬',
    MA: '🇲🇦',
  };
  return flags[code] || '🌍';
}

export function getTaskTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    SURVEY: '📊',
    APP_INSTALL: '📱',
    VIDEO: '🎬',
    SIGNUP: '📝',
    SOCIAL_FOLLOW: '👥',
    SOCIAL_LIKE: '❤️',
    SOCIAL_SHARE: '📤',
    REVIEW: '⭐',
    DATA_ENTRY: '⌨️',
    IMAGE_LABEL: '🖼️',
    TRANSLATION: '🌐',
    CONTENT_CREATION: '✍️',
    OTHER: '📋',
  };
  return icons[type] || '📋';
}

export function calculateSuccessRate(approved: number, total: number): number {
  if (total === 0) return 100;
  return Math.round((approved / total) * 100 * 100) / 100;
}

export function getPayoutRange(tasks: { payout: number }[]): { min: number; max: number } {
  if (tasks.length === 0) return { min: 0, max: 0 };
  const payouts = tasks.map(t => Number(t.payout));
  return {
    min: Math.min(...payouts),
    max: Math.max(...payouts),
  };
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .trim();
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
