export type PaymentType = 'commission' | 'referral' | 'penalty' | 'refund';
export type PaymentStatus = 'pending' | 'approved' | 'paid' | 'rejected';
export type TransactionType = 'credit' | 'debit';

export interface CommissionBreakdown {
  baseAmount: number;
  commissionRate: number;
  commissionAmount: number;
  finalAmount: number;
}

export interface ReferralDetails {
  referrerId: string;
  referrerName: string;
  referredUserId: string;
  referredUserName: string;
  tier: number;
  bonusAmount: number;
}

export interface StatusHistoryItem {
  id: string;
  timestamp: Date | string;
  status: PaymentStatus;
  note: string;
  updatedBy: string;
}

export interface PaymentTransaction {
  id: string;
  type: PaymentType;
  transactionType: TransactionType;
  partnerName: string;
  partnerId: string;
  amount: number;
  commission?: CommissionBreakdown;
  referral?: ReferralDetails;
  status: PaymentStatus;
  date: Date | string;
  description: string;
  statusHistory: StatusHistoryItem[];
  paymentMethod?: string;
  referenceId?: string;
}
