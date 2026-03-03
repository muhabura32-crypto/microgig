import axios from 'axios';
import crypto from 'crypto';
import { BaseProvider, ProviderConfig, TaskOffer, ConversionData, ProviderHealth } from './types';

interface AdGateOffer {
  offer_id: string;
  name: string;
  description: string;
  requirements: string;
  payout: number;
  currency: string;
  countries: string[];
  categories: string[];
  media: string;
  link: string;
  type: string;
}

export class AdGateProvider extends BaseProvider {
  private readonly baseUrl = 'https://api.adgatemedia.com/v1';

  constructor(config: ProviderConfig) {
    super('AdGate', config);
  }

  async getOffers(country?: string): Promise<TaskOffer[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/offers`, {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        params: {
          format: 'json',
          country: country || 'ALL',
        },
      });

      const offers: AdGateOffer[] = response.data.offers || [];
      
      return offers.map(offer => this.normalizeOffer({
        id: offer.offer_id,
        externalId: offer.offer_id,
        title: offer.name,
        description: offer.description,
        payout: offer.payout,
        currency: offer.currency || 'USD',
        country: offer.countries.includes('ALL') ? null : offer.countries[0],
        category: offer.categories?.[0] || 'other',
        requirements: {
          requirements: offer.requirements,
          type: offer.type,
        },
        thumbnailUrl: offer.media,
        trackingUrl: offer.link,
      }, this.getTaskType(offer.type)));
    } catch (error) {
      console.error('AdGate API error:', error);
      return [];
    }
  }

  async validatePostback(params: Record<string, string>): Promise<ConversionData | null> {
    try {
      const { offer_id, subid, payout, status } = params;
      
      // Validate signature
      if (this.config.secretKey) {
        const signature = params.signature;
        if (!signature) return null;
        
        const dataToSign = `${offer_id}${subid}${this.config.secretKey}`;
        const expectedSig = crypto.createHash('sha256').update(dataToSign).digest('hex');
        
        if (signature !== expectedSig) return null;
      }

      return {
        offerId: offer_id,
        subId: subid || '',
        payout: parseFloat(payout) || 0,
        currency: 'USD',
        status: status === '1' ? 'approved' : 'pending',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('AdGate postback validation error:', error);
      return null;
    }
  }

  async healthCheck(): Promise<ProviderHealth> {
    const startTime = Date.now();
    try {
      await axios.get(`${this.baseUrl}/ping`, {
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

  private getTaskType(type: string): string {
    const typeMap: Record<string, string> = {
      'offerwall': 'OTHER',
      'survey': 'SURVEY',
      'install': 'APP_INSTALL',
      'video': 'VIDEO',
      'locker': 'OTHER',
      'pin': 'OTHER',
      'download': 'APP_INSTALL',
      'quiz': 'SURVEY',
    };
    
    return typeMap[type?.toLowerCase() || ''] || 'OTHER';
  }

  generateTrackingUrl(offerId: string, userId: string, sessionId: string): string {
    const baseUrl = `https://tracking.adgatemedia.com/click/${offerId}`;
    return `${baseUrl}?subid=${userId}_${sessionId}`;
  }
}
