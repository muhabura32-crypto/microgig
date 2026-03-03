// Cryptocurrency Payment Gateway for AfriGig
// Support for USDT, BTC, ETH withdrawals

export interface CryptoConfig {
  network: 'trc20' | 'erc20' | 'bsc';
  apiKey: string;
  walletAddress: string;
}

export interface CryptoWithdrawal {
  id: string;
  userId: string;
  amount: number;
  currency: 'USDT' | 'BTC' | 'ETH';
  network: 'trc20' | 'erc20' | 'bsc';
  address: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transactionHash?: string;
  createdAt: Date;
}

// Exchange rates (in production, fetch from API)
const CRYPTO_RATES = {
  USDT: 1.0, // Always 1:1 with USD
  BTC: 43000, // Mock rate
  ETH: 2500,  // Mock rate
};

// Supported cryptocurrencies
export const CRYPTO_CURRENCIES = [
  {
    id: 'usdt_trc20',
    name: 'USDT (TRC20)',
    symbol: 'USDT',
    network: 'trc20',
    minWithdrawal: 5,
    maxWithdrawal: 10000,
    fee: 1,
    color: '#26A17B',
  },
  {
    id: 'usdt_erc20',
    name: 'USDT (ERC20)',
    symbol: 'USDT',
    network: 'erc20',
    minWithdrawal: 10,
    maxWithdrawal: 10000,
    fee: 5,
    color: '#26A17B',
  },
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    network: 'bitcoin',
    minWithdrawal: 0.001,
    maxWithdrawal: 1,
    fee: 0.0001,
    color: '#F7931A',
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    network: 'erc20',
    minWithdrawal: 0.01,
    maxWithdrawal: 10,
    fee: 0.005,
    color: '#627EEA',
  },
];

export function getCryptoCurrency(id: string) {
  return CRYPTO_CURRENCIES.find(c => c.id === id);
}

export function convertToCrypto(amountUSD: number, currency: string): number {
  switch (currency) {
    case 'USDT':
      return amountUSD / CRYPTO_RATES.USDT;
    case 'BTC':
      return amountUSD / CRYPTO_RATES.BTC;
    case 'ETH':
      return amountUSD / CRYPTO_RATES.ETH;
    default:
      return amountUSD;
  }
}

export function convertFromCrypto(amount: number, currency: string): number {
  switch (currency) {
    case 'USDT':
      return amount * CRYPTO_RATES.USDT;
    case 'BTC':
      return amount * CRYPTO_RATES.BTC;
    case 'ETH':
      return amount * CRYPTO_RATES.ETH;
    default:
      return amount;
  }
}

// Crypto withdrawal processor
export async function processCryptoWithdrawal(
  userId: string,
  amount: number,
  currency: string,
  network: string,
  address: string
): Promise<{ success: boolean; transactionId?: string; error?: string }> {
  // Validate address format
  if (!validateCryptoAddress(address, network)) {
    return { success: false, error: 'Invalid wallet address' };
  }
  
  // Get currency config
  const currencyConfig = CRYPTO_CURRENCIES.find(c => c.id === `${currency.toLowerCase()}_${network}`) ||
    CRYPTO_CURRENCIES.find(c => c.id === currency.toLowerCase());
  
  if (!currencyConfig) {
    return { success: false, error: 'Unsupported cryptocurrency' };
  }
  
  // Check limits
  if (amount < currencyConfig.minWithdrawal) {
    return { success: false, error: `Minimum withdrawal is ${currencyConfig.minWithdrawal} ${currency}` };
  }
  
  if (amount > currencyConfig.maxWithdrawal) {
    return { success: false, error: `Maximum withdrawal is ${currencyConfig.maxWithdrawal} ${currency}` };
  }
  
  // Process withdrawal (mock - in production use crypto payment API)
  const withdrawal: CryptoWithdrawal = {
    id: `crypto_${Date.now()}`,
    userId,
    amount,
    currency: currency as 'USDT' | 'BTC' | 'ETH',
    network: network as 'trc20' | 'erc20' | 'bsc',
    address,
    status: 'processing',
    createdAt: new Date(),
  };
  
  // Simulate processing
  const transactionHash = await processWithdrawalTransaction(withdrawal);
  
  return {
    success: true,
    transactionId: withdrawal.id,
  };
}

async function processWithdrawalTransaction(withdrawal: CryptoWithdrawal): Promise<string> {
  // In production, integrate with crypto payment processor like
  // - TRC20: TronGrid API
  // - ERC20: Infura/Alchemy
  // - BTC: BlockCypher
  
  // Generate mock transaction hash
  const hash = `0x${Math.random().toString(16).substr(2, 64)}`;
  return hash;
}

// Address validation
function validateCryptoAddress(address: string, network: string): boolean {
  switch (network) {
    case 'trc20':
      // TRC20 addresses start with T and are 34 chars
      return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address);
    case 'erc20':
    case 'ethereum':
      // ETH addresses start with 0x and are 42 chars
      return /^0x[1-9A-Fa-f]{40}$/.test(address);
    case 'bsc':
      // BSC addresses same as ETH
      return /^0x[1-9A-Fa-f]{40}$/.test(address);
    case 'bitcoin':
      // BTC addresses (legacy: 1..., segwit: 3..., bech32: bc1...)
      return /^(1|3|bc1)[1-9A-HJ-NP-Za-km-z]{25,39}$/.test(address);
    default:
      return false;
  }
}

// All payment methods available
export const ALL_PAYMENT_METHODS = {
  mobileMoney: [
    { id: 'mpesa', name: 'M-Pesa', countries: ['KE'], icon: '📱' },
    { id: 'mtn', name: 'MTN Mobile Money', countries: ['NG', 'GH', 'RW', 'UG'], icon: '📱' },
    { id: 'airtel', name: 'Airtel Money', countries: ['KE', 'NG', 'RW', 'UG', 'TZ'], icon: '📱' },
    { id: 'vodafone', name: 'Vodafone Cash', countries: ['GH'], icon: '📱' },
  ],
  bank: [
    { id: 'bank_transfer_ng', name: 'Bank Transfer (Nigeria)', countries: ['NG'], icon: '🏦' },
    { id: 'bank_transfer_ke', name: 'Bank Transfer (Kenya)', countries: ['KE'], icon: '🏦' },
    { id: 'bank_transfer_gh', name: 'Bank Transfer (Ghana)', countries: ['GH'], icon: '🏦' },
    { id: 'bank_transfer_za', name: 'Bank Transfer (South Africa)', countries: ['ZA'], icon: '🏦' },
  ],
  eWallets: [
    { id: 'paypal', name: 'PayPal', countries: ['GLOBAL'], icon: '💰' },
    { id: 'payoneer', name: 'Payoneer', countries: ['GLOBAL'], icon: '💰' },
    { id: 'skrill', name: 'Skrill', countries: ['GLOBAL'], icon: '💰' },
  ],
  crypto: [
    { id: 'usdt_trc20', name: 'USDT (TRC20)', icon: '🪙' },
    { id: 'usdt_erc20', name: 'USDT (ERC20)', icon: '🪙' },
    { id: 'btc', name: 'Bitcoin', icon: '₿' },
    { id: 'eth', name: 'Ethereum', icon: 'Ξ' },
  ],
};

export function getPaymentMethodsByCountry(country: string) {
  const methods: { id: string; name: string; icon: string }[] = [];
  
  // Mobile money
  for (const mm of ALL_PAYMENT_METHODS.mobileMoney) {
    if (mm.countries.includes(country) || mm.countries.includes('GLOBAL')) {
      methods.push(mm);
    }
  }
  
  // Bank transfers
  for (const bank of ALL_PAYMENT_METHODS.bank) {
    if (bank.countries.includes(country)) {
      methods.push(bank);
    }
  }
  
  // Add global e-wallets
  methods.push(...ALL_PAYMENT_METHODS.eWallets);
  
  // Add crypto
  methods.push(...ALL_PAYMENT_METHODS.crypto.map(c => ({ ...c, icon: c.icon })));
  
  return methods;
}
