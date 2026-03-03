import { v4 as uuidv4 } from 'uuid';

interface PaystackConfig {
  secretKey: string;
  publicKey?: string;
}

interface TransferParams {
  amount: number;
  currency: string;
  bankCode: string;
  accountNumber: string;
  accountHolderName: string;
  reference?: string;
  narration?: string;
}

interface MobileMoneyParams {
  amount: number;
  currency: string;
  provider: 'mtn" | "vodafone" | "airtel";
  phone: string;
  reference?: string;
}

interface Bank {
  id: number;
  name: string;
  slug: string;
  code: string;
  longcode: string;
  gateway: string | null;
}

interface ResolveAccountResult {
  account_number: string;
  account_name: string;
  bank_id: number;
}

export class PaystackService {
  private secretKey: string;
  private baseUrl = 'https://api.paystack.co';

  constructor(config: PaystackConfig) {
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

    if (!data.status) {
      throw new Error(data.message || 'Paystack API error');
    }

    return data.data;
  }

  // Get list of banks
  async getBanks(country: string = 'nigeria'): Promise<Bank[]> {
    const data = await this.request<{ data: Bank[] }>(
      `/bank?country=${country}`,
      'GET'
    );
    return data;
  }

  // Verify account number
  async verifyAccount(accountNumber: string, bankCode: string): Promise<ResolveAccountResult> {
    const data = await this.request<ResolveAccountResult>(
      `/bank/resolve`,
      'GET',
      {
        account_number: accountNumber,
        bank_code: bankCode,
      }
    );
    return data;
  }

  // Create transfer recipient
  async createTransferRecipient(
    type: 'bank' | 'mobile_money',
    name: string,
    accountNumber: string,
    bankCode: string,
    currency: string = 'NGN'
  ): Promise<{ recipient_code: string }> {
    const data = await this.request<{ recipient_code: string }>(
      '/transferrecipient',
      'POST',
      {
        type,
        name,
        account_number: accountNumber,
        bank_code: bankCode,
        currency,
      }
    );
    return data;
  }

  // Initiate transfer
  async initiateTransfer(params: TransferParams): Promise<{ reference: string; status: string }> {
    const reference = params.reference || `PS_${uuidv4()}`;
    
    // First create recipient
    const recipient = await this.createTransferRecipient(
      'bank',
      params.accountHolderName,
      params.accountNumber,
      params.bankCode,
      params.currency
    );

    // Then initiate transfer
    const data = await this.request<{ reference: string; status: string }>(
      '/transfer',
      'POST',
      {
        source: 'balance',
        amount: params.amount * 100, // Convert to kobo
        currency: params.currency,
        recipient: recipient.recipient_code,
        reference,
        naration: params.naration || 'AfriGig Withdrawal',
      }
    );

    return data;
  }

  // Initiate mobile money transfer
  async initiateMobileMoneyTransfer(params: MobileMoneyParams): Promise<{ reference: string; status: string }> {
    const reference = params.reference || `PS_${uuidv4()}`;
    
    const data = await this.request<{ reference: string; status: string }>(
      '/transfer',
      'POST',
      {
        source: 'balance',
        amount: params.amount * 100,
        currency: params.currency,
        recipient: {
          type: 'mobile_money',
          phone: params.phone,
          provider: params.provider,
        },
        reference,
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
      id: number;
      reference: string;
      status: string;
      amount: number;
    }>(`/transfer/${reference}`, 'GET');

    return data;
  }

  // Finalize transfer (for OTP)
  async finalizeTransfer(reference: string, otp: string): Promise<{ status: string }> {
    const data = await this.request<{ status: string }>(
      '/transfer/finalize_transfer',
      'POST',
      {
        reference,
        otp,
      }
    );

    return data;
  }

  // Verify webhook signature
  verifyWebhookSignature(payload: string, signature: string): boolean {
    const crypto = require('crypto');
    const hash = crypto
      .createHmac('sha512', this.secretKey)
      .update(payload)
      .digest('hex');
    return hash === signature;
  }

  // Get available balance
  async getAvailableBalance(currency: string = 'NGN'): Promise<number> {
    const data = await this.request<{ data: { balance: number }[] }>(
      '/balance',
      'GET'
    );
    
    const balanceObj = data.find(b => b.currency === currency);
    return balanceObj ? balanceObj.balance / 100 : 0;
  }
}

// Paystack bank codes for Nigeria
export const PAYSTACK_BANK_CODES: Record<string, string> = {
  '044': 'Access Bank',
  '232': 'Sterling Bank',
  '035': 'Wema Bank',
  '032': 'Union Bank',
  '215': 'Unity Bank',
  '50515': 'V Bank',
  '50276': 'Sabre Bank',
  '50304': 'Wema Bank',
  '560': 'Mint Street Bank',
  '305': 'Enterprise Bank',
  '076': 'Skye Bank',
  '068': 'Standard Chartered',
  '221': 'First Bank of Nigeria',
  '058': 'Guaranty Trust Bank',
  '057': 'Zenith Bank',
  '050': 'Ecobank Nigeria',
  '023': 'Citibank Nigeria',
  '084': 'FSDH',
  '063': 'Diamond Bank',
  '085': 'Avante',
};
