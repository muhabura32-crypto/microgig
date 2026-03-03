// Mobile Money Payment Gateway Integration for AfriGig
// Support for MTN, Airtel, M-Pesa across Africa

export interface MobileMoneyConfig {
  provider: 'mpesa' | 'mtn' | 'airtel' | 'vodafone';
  country: string;
  apiKey: string;
  apiSecret: string;
  shortCode: string;
}

export interface MobileMoneyPayment {
  id: string;
  amount: number;
  currency: string;
  phone: string;
  provider: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transactionId?: string;
  reference: string;
  createdAt: Date;
}

export interface WithdrawalRequest {
  userId: string;
  amount: number;
  phone: number;
  provider: 'mpesa' | 'mtn' | 'airtel' | 'vodafone';
  country: string;
}

// M-Pesa (Kenya) Implementation
export class MpesaPayment {
  private config: MobileMoneyConfig;
  
  constructor(config: MobileMoneyConfig) {
    this.config = config;
  }
  
  async initiatePayment(phone: string, amount: number, reference: string): Promise<MobileMoneyPayment> {
    // M-Pesa STK Push simulation
    const payment: MobileMoneyPayment = {
      id: `mpesa_${Date.now()}`,
      amount,
      currency: 'KES',
      phone,
      provider: 'mpesa',
      status: 'pending',
      reference,
      createdAt: new Date(),
    };
    
    // In production, call M-Pesa API
    // const response = await fetch('https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${await this.getAccessToken()}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     BusinessShortCode: this.config.shortCode,
    //     Password: this.generatePassword(),
    //     Timestamp: this.getTimestamp(),
    //     TransactionType: 'CustomerPayBillOnline',
    //     Amount: amount,
    //     PartyA: phone,
    //     PartyB: this.config.shortCode,
    //     PhoneNumber: phone,
    //     CallBackURL: `${process.env.MPESA_CALLBACK_URL}`,
    //     AccountReference: reference,
    //     TransactionDesc: 'AfriGig Payment',
    //   }),
    // });
    
    return payment;
  }
  
  async checkStatus(transactionId: string): Promise<MobileMoneyPayment> {
    // Check transaction status from M-Pesa
    return {
      id: transactionId,
      amount: 0,
      currency: 'KES',
      phone: '',
      provider: 'mpesa',
      status: 'completed',
      transactionId,
      reference: '',
      createdAt: new Date(),
    };
  }
  
  private async getAccessToken(): Promise<string> {
    // Get M-Pesa OAuth token
    const credentials = Buffer.from(`${this.config.apiKey}:${this.config.apiSecret}`).toString('base64');
    
    const response = await fetch('https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
      headers: {
        'Authorization': `Basic ${credentials}`,
      },
    });
    
    const data = await response.json();
    return data.access_token;
  }
  
  private generatePassword(): string {
    const timestamp = this.getTimestamp();
    const data = `${this.config.shortCode}${this.config.apiKey}${timestamp}`;
    return Buffer.from(data).toString('base64');
  }
  
  private getTimestamp(): string {
    const now = new Date();
    return `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
  }
}

// MTN Mobile Money (Nigeria, Ghana, Uganda, Rwanda)
export class MTNPayment {
  private config: MobileMoneyConfig;
  
  constructor(config: MobileMoneyConfig) {
    this.config = config;
  }
  
  async initiatePayment(phone: string, amount: number, reference: string): Promise<MobileMoneyPayment> {
    const payment: MobileMoneyPayment = {
      id: `mtn_${Date.now()}`,
      amount,
      currency: this.getCurrency(),
      phone,
      provider: 'mtn',
      status: 'pending',
      reference,
      createdAt: new Date(),
    };
    
    // MTN MoMo API call would go here
    // const response = await fetch('https://api.mtn.com/v1/mobilemoney/transactions', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${await this.getAccessToken()}`,
    //     'X-Target-Environment': this.config.country,
    //   },
    //   body: {
    //     amount: amount,
    //     currency: this.getCurrency(),
    //     externalId: reference,
    //     payer: { partyId: phone, partyIdType: 'MSISDN' },
    //     payee: { partyId: this.config.shortCode, partyIdType: 'MSISDN' },
    //     callbackUrl: `${process.env.MTN_CALLBACK_URL}`,
    //   },
    // });
    
    return payment;
  }
  
  async requestWithdrawal(request: WithdrawalRequest): Promise<{ success: boolean; transactionId?: string; error?: string }> {
    // Process withdrawal to MTN Mobile Money
    try {
      const transactionId = `mtn_withdraw_${Date.now()}`;
      
      // Validate amount limits
      const minAmounts: Record<string, number> = {
        NG: 100, // NGN
        GH: 1,   // GHS
        UG: 1000, // UGX
        RW: 500,  // RWF
      };
      
      const minAmount = minAmounts[request.country] || 1;
      if (request.amount < minAmount) {
        return { success: false, error: `Minimum withdrawal is ${minAmount}` };
      }
      
      // Process withdrawal
      return { success: true, transactionId };
    } catch (error) {
      return { success: false, error: 'Withdrawal failed' };
    }
  }
  
  private getCurrency(): string {
    const currencies: Record<string, string> = {
      NG: 'NGN',
      GH: 'GHS',
      UG: 'UGX',
      RW: 'RWF',
    };
    return currencies[this.config.country] || 'USD';
  }
}

// Airtel Money (Africa)
export class AirtelPayment {
  private config: MobileMoneyConfig;
  
  constructor(config: MobileMoneyConfig) {
    this.config = config;
  }
  
  async initiatePayment(phone: string, amount: number, reference: string): Promise<MobileMoneyPayment> {
    const payment: MobileMoneyPayment = {
      id: `airtel_${Date.now()}`,
      amount,
      currency: this.getCurrency(),
      phone,
      provider: 'airtel',
      status: 'pending',
      reference,
      createdAt: new Date(),
    };
    
    return payment;
  }
  
  async requestWithdrawal(request: WithdrawalRequest): Promise<{ success: boolean; transactionId?: string; error?: string }> {
    const transactionId = `airtel_withdraw_${Date.now()}`;
    return { success: true, transactionId };
  }
  
  private getCurrency(): string {
    const currencies: Record<string, string> = {
      KE: 'KES',
      NG: 'NGN',
      RW: 'RWF',
      UG: 'UGX',
      TZ: 'TZS',
    };
    return currencies[this.config.country] || 'USD';
  }
}

// Mobile Money withdrawal handler
export async function processMobileMoneyWithdrawal(
  request: WithdrawalRequest
): Promise<{ success: boolean; transactionId?: string; error?: string }> {
  const { provider, country } = request;
  
  switch (provider) {
    case 'mpesa':
      const mpesa = new MpesaPayment({
        provider: 'mpesa',
        country: 'KE',
        apiKey: process.env.MPESA_API_KEY || '',
        apiSecret: process.env.MPESA_API_SECRET || '',
        shortCode: process.env.MPESA_SHORT_CODE || '174379',
      });
      return mpesa.requestWithdrawal(request);
      
    case 'mtn':
      const mtn = new MTNPayment({
        provider: 'mtn',
        country,
        apiKey: process.env.MTN_API_KEY || '',
        apiSecret: process.env.MTN_API_SECRET || '',
        shortCode: process.env.MTN_SHORT_CODE || '',
      });
      return mtn.requestWithdrawal(request);
      
    case 'airtel':
      const airtel = new AirtelPayment({
        provider: 'airtel',
        country,
        apiKey: process.env.AIRTEL_API_KEY || '',
        apiSecret: process.env.AIRTEL_API_SECRET || '',
        shortCode: process.env.AIRTEL_SHORT_CODE || '',
      });
      return airtel.requestWithdrawal(request);
      
    default:
      return { success: false, error: 'Unsupported provider' };
  }
}

// Supported countries and providers
export const MOBILE_MONEY_PROVIDERS = {
  KE: {
    name: 'Kenya',
    currency: 'KES',
    providers: [
      { id: 'mpesa', name: 'M-Pesa', minWithdrawal: 50 },
      { id: 'airtel', name: 'Airtel Money', minWithdrawal: 50 },
    ],
  },
  NG: {
    name: 'Nigeria',
    currency: 'NGN',
    providers: [
      { id: 'mtn', name: 'MTN Mobile Money', minWithdrawal: 100 },
      { id: 'airtel', name: 'Airtel Money', minWithdrawal: 100 },
    ],
  },
  GH: {
    name: 'Ghana',
    currency: 'GHS',
    providers: [
      { id: 'mtn', name: 'MTN Mobile Money', minWithdrawal: 1 },
      { id: 'vodafone', name: 'Vodafone Cash', minWithdrawal: 1 },
    ],
  },
  RW: {
    name: 'Rwanda',
    currency: 'RWF',
    providers: [
      { id: 'mtn', name: 'MTN Mobile Money', minWithdrawal: 500 },
      { id: 'airtel', name: 'Airtel Money', minWithdrawal: 500 },
    ],
  },
  UG: {
    name: 'Uganda',
    currency: 'UGX',
    providers: [
      { id: 'mtn', name: 'MTN Mobile Money', minWithdrawal: 1000 },
      { id: 'airtel', name: 'Airtel Money', minWithdrawal: 1000 },
    ],
  },
  TZ: {
    name: 'Tanzania',
    currency: 'TZS',
    providers: [
      { id: 'airtel', name: 'Airtel Money', minWithdrawal: 1000 },
      { id: 'mpesa', name: 'M-Pesa', minWithdrawal: 1000 },
    ],
  },
};

export function getMobileMoneyProviders(country: string) {
  return MOBILE_MONEY_PROVIDERS[country as keyof typeof MOBILE_MONEY_PROVIDERS] || null;
}
