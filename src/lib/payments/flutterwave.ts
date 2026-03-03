import { v4 as uuidv4 } from 'uuid';

interface FlutterwaveConfig {
  secretKey: string;
  publicKey?: string;
}

interface TransferParams {
  amount: number;
  currency: string;
  bankCode: string;
  accountNumber: string;
  accountHolder: string;
  reference?: string;
  naration?: string;
}

interface MobileMoneyParams {
  amount: number;
  currency: string;
  network: string;
  phone: string;
  accountHolder: string;
  reference?: string;
  naration?: string;
}

interface Bank {
  id: number;
  code: string;
  name: string;
  ussd: string;
}

interface BankAccount {
  account_number: string;
  account_status: string;
  account_bank: string;
  mmf_id: string;
  finstack_customer_id: string;
  created_at: string;
  updated_at: string;
  account_name: string;
  is_deleted: boolean;
}

export class FlutterwaveService {
  private secretKey: string;
  private baseUrl = 'https://api.flutterwave.com/v3';

  constructor(config: FlutterwaveConfig) {
    this.secretKey = config.secretKey;
  }

  private async request<T>(endpoint: string, method: string, body?: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.secretKey}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Flutterwave API error');
    }

    return data.data;
  }

  // Get list of banks
  async getBanks(country: string = 'NG'): Promise<Bank[]> {
    const data = await this.request<{ data: Bank[] }>(
      `/banks/${country}`,
      'GET'
    );
    return data;
  }

  // Verify account number
  async verifyAccount(accountNumber: string, bankCode: string): Promise<BankAccount> {
    const data = await this.request<BankAccount>(
      `/accounts/resolve`,
      'POST',
      {
        account_number: accountNumber,
        account_bank: bankCode,
      }
    );
    return data;
  }

  // Create transfer to bank account
  async createTransfer(params: TransferParams): Promise<{ reference: string; status: string }> {
    const reference = params.reference || `TXF_${uuidv4()}`;
    
    const data = await this.request<{ reference: string; status: string }>(
      '/transfers',
      'POST',
      {
        account_bank: params.bankCode,
        account_number: params.accountNumber,
        amount: params.amount,
        currency: params.currency,
        reference,
        naration: params.naration || 'AfriGig Withdrawal',
        callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/flutterwave`,
      }
    );

    return data;
  }

  // Create mobile money transfer
  async createMobileMoneyTransfer(params: MobileMoneyParams): Promise<{ reference: string; status: string }> {
    const reference = params.reference || `TXF_${uuidv4()}`;
    
    const data = await this.request<{ reference: string; status: string }>(
      '/transfers',
      'POST',
      {
        account_bank: params.network, // e.g., MTN, AIRTEL
        account_number: params.phone,
        amount: params.amount,
        currency: params.currency,
        reference,
        naration: params.naration || 'AfriGig Withdrawal',
        callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/flutterwave`,
      }
    );

    return data;
  }

  // Get transfer status
  async getTransferStatus(reference: string): Promise<{
    id: number;
    reference: string;
    status: string;
    amount: number;
  }> {
    const data = await this.request<{
      data: {
        id: number;
        reference: string;
        status: string;
        amount: number;
      }
    }>(`/transfers/${reference}`, 'GET');

    return data;
  }

  // Get transactions
  async getTransactions(page: number = 1, limit: number = 10): Promise<unknown[]> {
    const data = await this.request<{ data: unknown[] }>(
      `/transactions?page=${page}&limit=${limit}`,
      'GET'
    );
    return data;
  }

  // Verify webhook signature
  verifyWebhookSignature(payload: string, signature: string): boolean {
    const hash = require('crypto')
      .createHash('sha256')
      .update(payload + this.secretKey)
      .digest('hex');
    return hash === signature;
  }
}

// Bank codes mapping
export const BANK_CODES: Record<string, string> = {
  // Nigeria
  '044': 'Access Bank',
  '023': 'Citibank',
  '063': 'Diamond Bank',
  '050': 'Ecobank',
  '011': 'First Bank of Nigeria',
  '058': 'Guaranty Trust Bank',
  '076': 'Keystone Bank',
  '082': 'Skye Bank',
  '057': 'Sterling Bank',
  '032': 'Union Bank of Nigeria',
  '033': 'United Bank for Africa',
  '215': 'Unity Bank',
  '035': 'Wema Bank',
  '057': 'Zenith Bank',
  
  // Kenya
  '01': 'National Bank of Kenya',
  '02': 'Kenya Commercial Bank',
  '03': 'Equity Bank',
  '04': 'Co-operative Bank',
  '05': 'Standard Chartered',
  
  // Ghana
  '01': 'Bank of Ghana',
  '02': ' Ghana Commercial Bank',
  '03': 'Ecobank Ghana',
  '04': 'UT Bank',
};
