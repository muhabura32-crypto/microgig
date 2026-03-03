import { LootablyProvider } from './lootably';
import { CPXProvider } from './cpx';
import { AdGateProvider } from './adgate';
import { BaseProvider, TaskOffer, ProviderHealth, ProviderConfig } from './types';

// Provider registry
const providers: Map<string, BaseProvider> = new Map();

// Initialize providers with configuration
export function initializeProviders(configs: Record<string, ProviderConfig>): void {
  // Lootably
  if (configs.lootably) {
    providers.set('LOOTABLY', new LootablyProvider(configs.lootably));
  }
  
  // CPX
  if (configs.cpx) {
    providers.set('CPX', new CPXProvider(configs.cpx));
  }
  
  // AdGate
  if (configs.adgate) {
    providers.set('ADGATE', new AdGateProvider(configs.adgate));
  }
}

// Get all active providers
export function getActiveProviders(): BaseProvider[] {
  return Array.from(providers.values());
}

// Get provider by name
export function getProvider(name: string): BaseProvider | undefined {
  return providers.get(name.toUpperCase());
}

// Get all offers from all providers
export async function getAllOffers(
  country?: string,
  category?: string,
  minPayout?: number
): Promise<TaskOffer[]> {
  const allOffers: TaskOffer[] = [];
  
  const providerPromises = Array.from(providers.values()).map(async (provider) => {
    try {
      const offers = await provider.getOffers(country);
      return offers;
    } catch (error) {
      console.error(`Error fetching offers from ${provider}:`, error);
      return [];
    }
  });
  
  const results = await Promise.all(providerPromises);
  
  for (const offers of results) {
    let filtered = offers;
    
    // Filter by category
    if (category) {
      filtered = filtered.filter(
        o => o.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    // Filter by min payout
    if (minPayout !== undefined) {
      filtered = filtered.filter(o => o.payout >= minPayout);
    }
    
    allOffers.push(...filtered);
  }
  
  // Sort by payout (highest first)
  return allOffers.sort((a, b) => b.payout - a.payout);
}

// Get offers by provider
export async function getProviderOffers(
  providerName: string,
  country?: string
): Promise<TaskOffer[]> {
  const provider = providers.get(providerName.toUpperCase());
  if (!provider) {
    throw new Error(`Provider ${providerName} not found`);
  }
  
  return provider.getOffers(country);
}

// Health check all providers
export async function checkAllProvidersHealth(): Promise<ProviderHealth[]> {
  const healthPromises = Array.from(providers.values()).map(async (provider) => {
    try {
      return await provider.healthCheck();
    } catch (error) {
      return {
        name: provider.constructor.name,
        status: 'down' as const,
        latency: 0,
        lastCheck: new Date(),
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  });
  
  return Promise.all(healthPromises);
}

// Validate postback from provider
export async function validateProviderPostback(
  providerName: string,
  params: Record<string, string>
): Promise<ReturnType<BaseProvider['validatePostback']>> {
  const provider = providers.get(providerName.toUpperCase());
  if (!provider) {
    console.error(`Provider ${providerName} not found`);
    return null;
  }
  
  return provider.validatePostback(params);
}

// Generate tracking URL for a specific offer
export function generateTrackingUrl(
  providerName: string,
  offerId: string,
  userId: string,
  sessionId: string
): string {
  const provider = providers.get(providerName.toUpperCase());
  if (!provider) {
    throw new Error(`Provider ${providerName} not found`);
  }
  
  // Call the provider's generateTrackingUrl method
  if ('generateTrackingUrl' in provider) {
    return (provider as unknown as { generateTrackingUrl: (offerId: string, userId: string, sessionId: string) => string })
      .generateTrackingUrl(offerId, userId, sessionId);
  }
  
  // Fallback
  return offerId;
}

// Get providers by country support
export function getProvidersByCountry(country: string): string[] {
  const countryProviders: string[] = [];
  
  // These would ideally be configured per provider
  const countrySupport: Record<string, string[]> = {
    NG: ['LOOTABLY', 'CPX', 'ADGATE'],
    KE: ['LOOTABLY', 'CPX', 'ADGATE'],
    GH: ['LOOTABLY', 'CPX'],
    ZA: ['LOOTABLY', 'CPX'],
    RW: ['CPX'],
    UG: ['CPX'],
  };
  
  return countryProviders.concat(countrySupport[country] || []);
}

// Convenience functions for getting tasks from specific providers
export async function getLootablyTasks(country?: string): Promise<TaskOffer[]> {
  const provider = providers.get('LOOTABLY');
  if (!provider) {
    return getMockTasks('Lootably', country);
  }
  try {
    return await provider.getOffers(country);
  } catch (error) {
    console.error('Error fetching Lootably tasks:', error);
    return getMockTasks('Lootably', country);
  }
}

export async function getCPXTasks(country?: string): Promise<TaskOffer[]> {
  const provider = providers.get('CPX');
  if (!provider) {
    return getMockTasks('CPX', country);
  }
  try {
    return await provider.getOffers(country);
  } catch (error) {
    console.error('Error fetching CPX tasks:', error);
    return getMockTasks('CPX', country);
  }
}

export async function getAdGateTasks(country?: string): Promise<TaskOffer[]> {
  const provider = providers.get('ADGATE');
  if (!provider) {
    return getMockTasks('AdGate', country);
  }
  try {
    return await provider.getOffers(country);
  } catch (error) {
    console.error('Error fetching AdGate tasks:', error);
    return getMockTasks('AdGate', country);
  }
}

// Mock tasks fallback function
function getMockTasks(provider: string, country?: string): TaskOffer[] {
  const countries = country ? [country.toUpperCase(), 'GLOBAL'] : ['NG', 'KE', 'GH', 'ZA', 'RW', 'UG'];
  
  const mockTasks: TaskOffer[] = [
    {
      id: `${provider.toLowerCase()}-1`,
      title: `${provider} Survey - Earn $0.50`,
      description: 'Complete a quick survey and earn money',
      payout: 0.50,
      category: 'surveys',
      countries: countries as any,
      provider: provider,
      difficulty: 'easy',
      estimatedTime: '5 min',
      requirements: [],
    },
    {
      id: `${provider.toLowerCase()}-2`,
      title: `${provider} App Install`,
      description: 'Download and try a new mobile app',
      payout: 0.75,
      category: 'app-installs',
      countries: countries as any,
      provider: provider,
      difficulty: 'easy',
      estimatedTime: '3 min',
      requirements: [],
    },
    {
      id: `${provider.toLowerCase()}-3`,
      title: `${provider} Sign Up Offer`,
      description: 'Create an account on partner website',
      payout: 1.00,
      category: 'signups',
      countries: countries as any,
      provider: provider,
      difficulty: 'medium',
      estimatedTime: '5 min',
      requirements: [],
    },
    {
      id: `${provider.toLowerCase()}-4`,
      title: `${provider} Video Watch`,
      description: 'Watch promotional videos and earn',
      payout: 0.25,
      category: 'video-watching',
      countries: countries as any,
      provider: provider,
      difficulty: 'easy',
      estimatedTime: '2 min',
      requirements: [],
    },
  ];

  return mockTasks;
}
