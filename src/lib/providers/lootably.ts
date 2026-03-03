import axios from 'axios';
import crypto from 'crypto';
import { BaseProvider, ProviderConfig, TaskOffer, ConversionData, ProviderHealth } from './types';

interface LootablyOffer {
  offer_id: string;
  offer_name: string;
  description: string;
  requirements: string;
  payout: number;
  currency: string;
  countries: string[];
  category: string;
  platform: string;
  thumbnail: string;
  tracking_url: string;
  preview_url: string;
}

export class LootablyProvider extends BaseProvider {
  private readonly baseUrl = 'https://api.lootably.com/v1';

  constructor(config: ProviderConfig) {
    super('Lootably', config);
  }

  async getOffers(country?: string): Promise<TaskOffer[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/offers`, {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'X-Publisher-Id': this.config.publisherId,
        },
        params: {
          country: country || 'ALL',
          format: 'json',
        },
      });

      const offers: LootablyOffer[] = response.data.offers || [];
      
      return offers.map(offer => this.normalizeOffer({
        id: offer.offer_id,
        externalId: offer.offer_id,
        title: offer.offer_name,
        description: offer.description,
        payout: offer.payout,
        currency: offer.currency || 'USD',
        country: offer.countries.includes('ALL') ? null : offer.countries[0],
        category: offer.category,
        requirements: {
          requirements: offer.requirements,
          platform: offer.platform,
        },
        thumbnailUrl: offer.thumbnail,
        trackingUrl: offer.tracking_url,
        completionUrl: offer.preview_url,
      }, this.getTaskType(offer.category)));
    } catch (error) {
      console.error('Lootably API error:', error);
      return [];
    }
  }

  async validatePostback(params: Record<string, string>): Promise<ConversionData | null> {
    try {
      const { offer_id, payout, sub_id, status } = params;
      
      // Verify signature if secret is provided
      if (this.config.secretKey) {
        const signature = params.signature;
        if (!signature) return null;
        
        const expectedSignature = crypto
          .createHash('sha256')
          .update(`${offer_id}${sub_id}${this.config.secretKey}`)
          .digest('hex');
        
        if (signature !== expectedSignature) return null;
      }

      return {
        offerId: offer_id,
        subId: sub_id || '',
        payout: parseFloat(payout) || 0,
        currency: 'USD',
        status: status === '1' ? 'approved' : 'pending',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Lootably postback validation error:', error);
      return null;
    }
  }

  async healthCheck(): Promise<ProviderHealth> {
    const startTime = Date.now();
    try {
      await axios.get(`${this.baseUrl}/status`, {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        timeout: 5000,
      });
      
      return {
        name: this.name,
        status: 'healthy',
        latency: Date.now() - startTime,
        lastCheck: new Date(),
      };
    } catch (error) {
      return {
        name: this.name,
        status: 'down',
        latency: Date.now() - startTime,
        lastCheck: new Date(),
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  private getTaskType(category: string): string {
    const categoryMap: Record<string, string> = {
      'surveys': 'SURVEY',
      'survey': 'SURVEY',
      'install': 'APP_INSTALL',
      'app install': 'APP_INSTALL',
      'video': 'VIDEO',
      'watch': 'VIDEO',
      'signup': 'SIGNUP',
      'register': 'SIGNUP',
      'game': 'OTHER',
      'shopping': 'OTHER',
    };
    
    return categoryMap[category.toLowerCase()] || 'OTHER';
  }

  // Generate tracking URL with sub parameters
  generateTrackingUrl(offerId: string, userId: string, sessionId: string): string {
    const baseUrl = `https://track.lootably.com/offer/${offerId}`;
    const params = new URLSearchParams({
      pub_id: this.config.publisherId || '',
      sub_id: `${userId}_${sessionId}`,
      ip: '{{ip}}',
    });
    return `${baseUrl}?${params.toString()}`;
  }
}
