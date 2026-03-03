// Provider types and interfaces for offerwall integration

export interface ProviderConfig {
  apiKey?: string;
  apiSecret?: string;
  publisherId?: string;
  secretKey?: string;
  webhookSecret?: string;
}

export interface OfferTask {
  id: string;
  externalId: string;
  title: string;
  description: string;
  payout: number;
  currency: string;
  country: string | null;
  category: string | null;
  requirements: Record<string, unknown>;
  thumbnailUrl: string | null;
  trackingUrl: string;
  completionUrl?: string;
  estimatedTime?: number;
}

export interface TaskOffer {
  // Normalized task data
  id: string;
  provider: string;
  externalId: string;
  title: string;
  description: string;
  instructions?: string;
  payout: number;
  currency: string;
  country: string | null;
  category: string;
  taskType: string;
  requirements: Record<string, unknown>;
  thumbnailUrl: string | null;
  trackingUrl: string;
  completionUrl?: string;
  estimatedTime?: number;
  proofRequired: boolean;
  proofType: string;
}

export interface ConversionData {
  offerId: string;
  subId: string;
  payout: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface ProviderHealth {
  name: string;
  status: 'healthy' | 'degraded' | 'down';
  latency: number;
  lastCheck: Date;
  error?: string;
}

// Base provider interface
export abstract class BaseProvider {
  protected config: ProviderConfig;
  protected name: string;

  constructor(name: string, config: ProviderConfig) {
    this.name = name;
    this.config = config;
  }

  abstract getOffers(country?: string): Promise<TaskOffer[]>;
  abstract validatePostback(params: Record<string, string>): Promise<ConversionData | null>;
  abstract healthCheck(): Promise<ProviderHealth>;

  protected normalizeOffer(offer: OfferTask, taskType: string): TaskOffer {
    return {
      id: `${this.name.toLowerCase()}_${offer.externalId}`,
      provider: this.name,
      externalId: offer.externalId,
      title: offer.title,
      description: offer.description,
      payout: offer.payout,
      currency: offer.currency || 'USD',
      country: offer.country,
      category: offer.category || 'other',
      taskType,
      requirements: offer.requirements || {},
      thumbnailUrl: offer.thumbnailUrl,
      trackingUrl: offer.trackingUrl,
      completionUrl: offer.completionUrl,
      estimatedTime: offer.estimatedTime,
      proofRequired: false,
      proofType: 'none',
    };
  }
}
