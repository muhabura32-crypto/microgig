import axios from 'axios';
import crypto from 'crypto';
import { BaseProvider, ProviderConfig, TaskOffer, ConversionData, ProviderHealth } from './types';

interface CPXOffer {
  id: string;
  title: string;
  description: string;
  payout: number;
  currency: string;
  countries: string[];
  category: string;
  type: string;
  media: string;
  link: string;
  requirement: string;
  epc: number;
}

export class CPXProvider extends BaseProvider {
  private readonly baseUrl = 'https://offers.cpx-research.com/api/v1';

  constructor(config: ProviderConfig) {
    super('CPX', config);
  }

  async getOffers(country?: string): Promise<TaskOffer[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/offers`, {
        headers: {
          'Api-Key': this.config.apiKey,
        },
        params: {
          format: 'json',
          country: country || undefined,
          limit: 100,
        },
      });

      const offers: CPXOffer[] = response.data.offers || [];
      
      return offers.map(offer => this.normalizeOffer({
        id: offer.id,
        externalId: offer.id,
        title: offer.title,
        description: offer.description,
        payout: offer.payout,
        currency: offer.currency || 'USD',
        country: offer.countries.includes('ALL') ? null : offer.countries[0],
        category: offer.category,
        requirements: {
          requirement: offer.requirement,
          type: offer.type,
          epc: offer.epc,
        },
        thumbnailUrl: offer.media,
        trackingUrl: offer.link,
      }, this.getTaskType(offer.category, offer.type)));
    } catch (error) {
      console.error('CPX API error:', error);
      return [];
    }
  }

  async validatePostback(params: Record<string, string>): Promise<ConversionData | null> {
    try {
      const { offer_id, sub_id, payout, status, sig } = params;
      
      // Validate signature
      if (this.config.secretKey) {
        const dataToSign = `${offer_id}${sub_id}${payout}${this.config.secretKey}`;
        const expectedSig = crypto.createHash('sha256').update(dataToSign).digest('hex');
        
        if (sig !== expectedSig) {
          console.error('CPX signature mismatch');
          return null;
        }
      }

      return {
        offerId: offer_id,
        subId: sub_id || '',
        payout: parseFloat(payout) || 0,
        currency: 'USD',
        status: status === '1' || status === 'approved' ? 'approved' : 'pending',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('CPX postback validation error:', error);
      return null;
    }
  }

  async healthCheck(): Promise<ProviderHealth> {
    const startTime = Date.now();
    try {
      await axios.get(`${this.baseUrl}/ping`, {
        headers: {
          'Api-Key': this.config.apiKey,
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

  private getTaskType(category: string, type: string): string {
    const categoryMap: Record<string, string> = {
      'survey': 'SURVEY',
      'surveys': 'SURVEY',
      'app_install': 'APP_INSTALL',
      'install': 'APP_INSTALL',
      'video': 'VIDEO',
      'download': 'APP_INSTALL',
      'game': 'OTHER',
      'quiz': 'SURVEY',
    };
    
    return categoryMap[category?.toLowerCase() || ''] || 'OTHER';
  }

  generateTrackingUrl(offerId: string, userId: string, sessionId: string): string {
    const baseUrl = `https://offers.cpx-research.com/l/${offerId}`;
    return `${baseUrl}?subid=${userId}_${sessionId}`;
  }
}
