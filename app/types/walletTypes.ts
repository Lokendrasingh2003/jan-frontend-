// Wallet and Payment Types and Interfaces

export type PaymentStatus = 
  | 'pending'
  | 'processing'
  | 'success'
  | 'failed'
  | 'refunded'
  | 'cancelled';

export type PaymentMethod = 
  | 'upi'
  | 'card'
  | 'netbanking'
  | 'wallet'
  | 'cash'
  | 'bank_transfer';

export type TransactionType = 
  | 'donation'
  | 'payment'
  | 'refund'
  | 'withdrawal'
  | 'reward'
  | 'penalty';

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface Payment {
  id: string;
  transactionId: string;
  amount: number;
  currency: Currency;
  type: TransactionType;
  status: PaymentStatus;
  paymentMethod: PaymentMethod;
  from: PaymentParty;
  to: PaymentParty | string;
  purpose: string;
  description?: string;
  metadata?: PaymentMetadata;
  fees?: number;
  tax?: number;
  netAmount?: number;
  receipt?: string;
  invoice?: string;
  createdAt: Date;
  updatedAt: Date;
  processedAt?: Date;
  refundedAt?: Date;
  failureReason?: string;
}

export interface PaymentParty {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  type?: 'user' | 'partner' | 'organization' | 'system';
}

export interface PaymentMetadata {
  emergencyId?: string;
  grievanceId?: string;
  campaignId?: string;
  userId?: string;
  orderId?: string;
  gateway?: string;
  gatewayTransactionId?: string;
  ipAddress?: string;
  userAgent?: string;
  customData?: Record<string, unknown>;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: Currency;
  status: 'active' | 'suspended' | 'frozen' | 'closed';
  availableBalance: number;
  lockedBalance: number;
  totalCredits: number;
  totalDebits: number;
  createdAt: Date;
  updatedAt: Date;
  lastTransactionAt?: Date;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  transactionId: string;
  type: 'credit' | 'debit';
  amount: number;
  currency: Currency;
  balanceBefore: number;
  balanceAfter: number;
  status: PaymentStatus;
  category: TransactionType;
  description: string;
  reference?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  processedAt?: Date;
}

export interface PaymentGateway {
  id: string;
  name: string;
  type: PaymentMethod;
  isActive: boolean;
  apiKey?: string;
  merchantId?: string;
  supportedCurrencies: Currency[];
  transactionFee: {
    type: 'fixed' | 'percentage';
    value: number;
  };
  minAmount?: number;
  maxAmount?: number;
  processingTime?: string;
  iconUrl?: string;
}

export interface Refund {
  id: string;
  paymentId: string;
  transactionId: string;
  amount: number;
  currency: Currency;
  reason: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  requestedBy: {
    id: string;
    name: string;
  };
  approvedBy?: {
    id: string;
    name: string;
  };
  createdAt: Date;
  processedAt?: Date;
  completedAt?: Date;
  failureReason?: string;
}

export interface Donation extends Payment {
  type: 'donation';
  campaign?: {
    id: string;
    name: string;
  };
  isAnonymous: boolean;
  message?: string;
  certificateUrl?: string;
  taxBenefit?: {
    eligible: boolean;
    amount?: number;
    certificateIssued?: boolean;
  };
}

export interface PaymentStats {
  totalTransactions: number;
  totalAmount: number;
  successRate: number;
  pendingCount: number;
  failedCount: number;
  averageTransactionValue: number;
  byMethod: Record<PaymentMethod, { count: number; amount: number }>;
  byStatus: Record<PaymentStatus, number>;
  recentTransactions: Payment[];
  monthlyRevenue: number;
  todayRevenue: number;
}

export interface PaymentFilter {
  status?: PaymentStatus[];
  method?: PaymentMethod[];
  type?: TransactionType[];
  dateFrom?: Date;
  dateTo?: Date;
  amountMin?: number;
  amountMax?: number;
  userId?: string;
  transactionId?: string;
}

export interface PaymentCreate {
  amount: number;
  currency?: Currency;
  type: TransactionType;
  paymentMethod: PaymentMethod;
  purpose: string;
  description?: string;
  to?: string;
  metadata?: PaymentMetadata;
}
