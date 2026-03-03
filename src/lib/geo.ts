import { NextRequest } from 'next/server';
import geoip from 'geoip-lite';

export interface GeoData {
  country: string;
  city?: string;
  region?: string;
  ll?: [number, number];
}

// African countries we support
export const SUPPORTED_COUNTRIES = [
  { code: 'NG', name: 'Nigeria', currency: 'NGN', flag: '🇳🇬' },
  { code: 'KE', name: 'Kenya', currency: 'KES', flag: '🇰🇪' },
  { code: 'GH', name: 'Ghana', currency: 'GHS', flag: '🇬🇭' },
  { code: 'ZA', name: 'South Africa', currency: 'ZAR', flag: '🇿🇦' },
  { code: 'RW', name: 'Rwanda', currency: 'RWF', flag: '🇷🇼' },
  { code: 'UG', name: 'Uganda', currency: 'UGX', flag: '🇺🇬' },
  { code: 'TZ', name: 'Tanzania', currency: 'TZS', flag: '🇹🇿' },
  { code: 'CI', name: 'Ivory Coast', currency: 'XOF', flag: '🇨🇮' },
  { code: 'CM', name: 'Cameroon', currency: 'XAF', flag: '🇨🇲' },
  { code: 'SN', name: 'Senegal', currency: 'XOF', flag: '🇸🇳' },
  { code: 'ET', name: 'Ethiopia', currency: 'ETB', flag: '🇪🇹' },
  { code: 'EG', name: 'Egypt', currency: 'EGP', flag: '🇪🇬' },
  { code: 'MA', name: 'Morocco', currency: 'MAD', flag: '🇲🇦' },
] as const;

export type SupportedCountryCode = typeof SUPPORTED_COUNTRIES[number]['code'];

export function getCountryFromIP(ip: string): string | null {
  try {
    // Handle localhost/development
    if (ip === '127.0.0.1' || ip === '::1' || ip.startsWith('192.168.') || ip.startsWith('10.')) {
      return 'NG'; // Default to Nigeria for development
    }
    
    const geo = geoip.lookup(ip);
    if (geo && geo.country) {
      return geo.country;
    }
    return null;
  } catch (error) {
    console.error('GeoIP lookup error:', error);
    return null;
  }
}

export function getGeoFromRequest(request: NextRequest): GeoData {
  // Check for Cloudflare headers
  const cfCountry = request.headers.get('cf-ipcountry');
  const vercelCountry = request.headers.get('x-vercel-ip-country');
  
  let country = cfCountry || vercelCountry || 'NG';
  
  // Validate it's a supported country
  const supportedCodes = SUPPORTED_COUNTRIES.map(c => c.code);
  if (!supportedCodes.includes(country)) {
    country = 'NG'; // Default to Nigeria
  }
  
  return {
    country,
  };
}

export function getCountryFromHeaders(headers: Headers): string {
  const cfCountry = headers.get('cf-ipcountry');
  const vercelCountry = headers.get('x-vercel-ip-country');
  const country = cfCountry || vercelCountry || 'NG';
  
  const supportedCodes = SUPPORTED_COUNTRIES.map(c => c.code);
  return supportedCodes.includes(country) ? country : 'NG';
}

export function getCountryInfo(code: string) {
  return SUPPORTED_COUNTRIES.find(c => c.code === code) || {
    code,
    name: code,
    currency: 'USD',
    flag: '🌍',
  };
}

export function isAfricanCountry(code: string): boolean {
  return SUPPORTED_COUNTRIES.some(c => c.code === code);
}

export function getCountryCurrency(code: string): string {
  const info = getCountryInfo(code);
  return info.currency;
}
