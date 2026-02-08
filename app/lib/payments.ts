// Payment types and utility functions
import type {
  PaymentType,
  PaymentStatus,
  TransactionType,
  CommissionBreakdown,
  ReferralDetails,
  StatusHistoryItem,
  PaymentTransaction,
} from '@/app/types/paymentTransaction';

export type {
  PaymentType,
  PaymentStatus,
  TransactionType,
  CommissionBreakdown,
  ReferralDetails,
  StatusHistoryItem,
  PaymentTransaction as Transaction,
};

export interface WalletBalance {
  total: number;
  pendingSettlements: number;
  paidThisMonth: number;
  totalCommissionEarned: number;
}

export interface CommissionSettings {
  statePartnerRate: number;
  districtPartnerRate: number;
  referralBonusAmount: number;
  minimumWithdrawalBalance: number;
  paymentProcessingFee: number;
}

// Mock data
export const mockTransactions: PaymentTransaction[] = [
  {
    id: 'TXN001',
    type: 'commission',
    transactionType: 'credit',
    partnerName: 'Rajesh Kumar',
    partnerId: 'P001',
    amount: 15000,
    commission: {
      baseAmount: 300000,
      commissionRate: 5,
      commissionAmount: 15000,
      finalAmount: 15000,
    },
    status: 'pending',
    date: new Date('2024-02-01'),
    description: 'Commission for Q1 2024 referrals',
    statusHistory: [
      {
        id: 'SH001',
        timestamp: new Date('2024-02-01'),
        status: 'pending',
        note: 'Commission generated',
        updatedBy: 'System',
      },
    ],
  },
  {
    id: 'TXN002',
    type: 'referral',
    transactionType: 'credit',
    partnerName: 'Priya Sharma',
    partnerId: 'P002',
    amount: 500,
    referral: {
      referrerId: 'P002',
      referrerName: 'Priya Sharma',
      referredUserId: 'U123',
      referredUserName: 'Amit Patel',
      tier: 1,
      bonusAmount: 500,
    },
    status: 'approved',
    date: new Date('2024-02-02'),
    description: 'Referral bonus for new user signup',
    statusHistory: [
      {
        id: 'SH002',
        timestamp: new Date('2024-02-02'),
        status: 'pending',
        note: 'Referral bonus generated',
        updatedBy: 'System',
      },
      {
        id: 'SH003',
        timestamp: new Date('2024-02-02T10:30:00'),
        status: 'approved',
        note: 'Approved by admin',
        updatedBy: 'Admin',
      },
    ],
  },
  {
    id: 'TXN003',
    type: 'commission',
    transactionType: 'credit',
    partnerName: 'Vikram Singh',
    partnerId: 'P003',
    amount: 9000,
    commission: {
      baseAmount: 300000,
      commissionRate: 3,
      commissionAmount: 9000,
      finalAmount: 9000,
    },
    status: 'paid',
    date: new Date('2024-01-28'),
    description: 'State partner commission - January 2024',
    statusHistory: [
      {
        id: 'SH004',
        timestamp: new Date('2024-01-28'),
        status: 'pending',
        note: 'Commission generated',
        updatedBy: 'System',
      },
      {
        id: 'SH005',
        timestamp: new Date('2024-01-29'),
        status: 'approved',
        note: 'Approved for payment',
        updatedBy: 'Admin',
      },
      {
        id: 'SH006',
        timestamp: new Date('2024-01-30'),
        status: 'paid',
        note: 'Payment processed via UPI',
        updatedBy: 'Finance Team',
      },
    ],
    paymentMethod: 'UPI',
    referenceId: 'UPI123456789',
  },
  {
    id: 'TXN004',
    type: 'penalty',
    transactionType: 'debit',
    partnerName: 'Anjali Gupta',
    partnerId: 'P004',
    amount: 2000,
    status: 'paid',
    date: new Date('2024-02-03'),
    description: 'Penalty for policy violation',
    statusHistory: [
      {
        id: 'SH007',
        timestamp: new Date('2024-02-03'),
        status: 'pending',
        note: 'Penalty assessed',
        updatedBy: 'Compliance Team',
      },
      {
        id: 'SH008',
        timestamp: new Date('2024-02-03T14:00:00'),
        status: 'approved',
        note: 'Penalty confirmed',
        updatedBy: 'Manager',
      },
      {
        id: 'SH009',
        timestamp: new Date('2024-02-03T16:00:00'),
        status: 'paid',
        note: 'Amount deducted from wallet',
        updatedBy: 'System',
      },
    ],
  },
  {
    id: 'TXN005',
    type: 'refund',
    transactionType: 'debit',
    partnerName: 'Suresh Reddy',
    partnerId: 'P005',
    amount: 5000,
    status: 'approved',
    date: new Date('2024-02-04'),
    description: 'Refund for cancelled service',
    statusHistory: [
      {
        id: 'SH010',
        timestamp: new Date('2024-02-04'),
        status: 'pending',
        note: 'Refund requested',
        updatedBy: 'Customer Service',
      },
      {
        id: 'SH011',
        timestamp: new Date('2024-02-04T11:00:00'),
        status: 'approved',
        note: 'Refund approved',
        updatedBy: 'Admin',
      },
    ],
  },
  {
    id: 'TXN006',
    type: 'commission',
    transactionType: 'credit',
    partnerName: 'Meena Krishnan',
    partnerId: 'P006',
    amount: 12500,
    commission: {
      baseAmount: 250000,
      commissionRate: 5,
      commissionAmount: 12500,
      finalAmount: 12500,
    },
    status: 'pending',
    date: new Date('2024-02-05'),
    description: 'Commission for February 2024',
    statusHistory: [
      {
        id: 'SH012',
        timestamp: new Date('2024-02-05'),
        status: 'pending',
        note: 'Commission generated',
        updatedBy: 'System',
      },
    ],
  },
  {
    id: 'TXN007',
    type: 'referral',
    transactionType: 'credit',
    partnerName: 'Karthik Iyer',
    partnerId: 'P007',
    amount: 500,
    referral: {
      referrerId: 'P007',
      referrerName: 'Karthik Iyer',
      referredUserId: 'U124',
      referredUserName: 'Deepa Khanna',
      tier: 1,
      bonusAmount: 500,
    },
    status: 'paid',
    date: new Date('2024-01-25'),
    description: 'Referral bonus',
    statusHistory: [
      {
        id: 'SH013',
        timestamp: new Date('2024-01-25'),
        status: 'pending',
        note: 'Referral bonus generated',
        updatedBy: 'System',
      },
      {
        id: 'SH014',
        timestamp: new Date('2024-01-26'),
        status: 'approved',
        note: 'Approved',
        updatedBy: 'Admin',
      },
      {
        id: 'SH015',
        timestamp: new Date('2024-01-27'),
        status: 'paid',
        note: 'Paid via Bank Transfer',
        updatedBy: 'Finance Team',
      },
    ],
    paymentMethod: 'Bank Transfer',
    referenceId: 'NEFT987654321',
  },
  {
    id: 'TXN008',
    type: 'commission',
    transactionType: 'credit',
    partnerName: 'Rajesh Kumar',
    partnerId: 'P001',
    amount: 18000,
    commission: {
      baseAmount: 360000,
      commissionRate: 5,
      commissionAmount: 18000,
      finalAmount: 18000,
    },
    status: 'rejected',
    date: new Date('2024-01-20'),
    description: 'Commission for December 2023',
    statusHistory: [
      {
        id: 'SH016',
        timestamp: new Date('2024-01-20'),
        status: 'pending',
        note: 'Commission generated',
        updatedBy: 'System',
      },
      {
        id: 'SH017',
        timestamp: new Date('2024-01-21'),
        status: 'rejected',
        note: 'Duplicate entry - Already paid in TXN001',
        updatedBy: 'Admin',
      },
    ],
  },
];

export const mockWalletBalance: WalletBalance = {
  total: 125000,
  pendingSettlements: 27500,
  paidThisMonth: 45000,
  totalCommissionEarned: 285000,
};

export const defaultCommissionSettings: CommissionSettings = {
  statePartnerRate: 3,
  districtPartnerRate: 5,
  referralBonusAmount: 500,
  minimumWithdrawalBalance: 1000,
  paymentProcessingFee: 50,
};

// Utility functions
export const formatCurrency = (amount: number): string => {
  // Manual deterministic formatting in Indian numbering system (e.g., 12,34,567)
  const rounded = Math.round(amount);
  const str = Math.abs(rounded).toString();
  const lastThree = str.slice(-3);
  const other = str.slice(0, -3);
  const formattedOther = other.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  const formatted = other ? `${formattedOther},${lastThree}` : lastThree;
  const sign = rounded < 0 ? '-' : '';
  return `₹${sign}${formatted}`;
};

export const formatDate = (date: Date | string): string => {
  const dateStr = date instanceof Date ? date.toISOString() : String(date);
  const isoDate = dateStr.split('T')[0];
  const [year, month, day] = isoDate.split('-');
  return `${day}-${month}-${year}`;
};

export const getPaymentTypeLabel = (type: PaymentType): string => {
  const labels: Record<PaymentType, string> = {
    commission: 'Commission',
    referral: 'Referral Bonus',
    penalty: 'Penalty',
    refund: 'Refund',
  };
  return labels[type];
};

export const getPaymentTypeColor = (type: PaymentType): 'success' | 'info' | 'error' | 'warning' => {
  const colors: Record<PaymentType, 'success' | 'info' | 'error' | 'warning'> = {
    commission: 'success',
    referral: 'info',
    penalty: 'error',
    refund: 'warning',
  };
  return colors[type];
};

export const getStatusColor = (status: PaymentStatus): 'default' | 'warning' | 'success' | 'error' => {
  const colors: Record<PaymentStatus, 'default' | 'warning' | 'success' | 'error'> = {
    pending: 'warning',
    approved: 'default',
    paid: 'success',
    rejected: 'error',
  };
  return colors[status];
};

export const calculateWalletStats = (
  transactions: PaymentTransaction[],
  referenceDate: Date = new Date()
): WalletBalance => {
  const now = referenceDate;
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  let total = 0;
  let pendingSettlements = 0;
  let paidThisMonth = 0;
  let totalCommissionEarned = 0;

  transactions.forEach((txn) => {
    if (txn.transactionType === 'credit' && txn.status === 'paid') {
      total += txn.amount;
    }
    if (txn.transactionType === 'debit' && txn.status === 'paid') {
      total -= txn.amount;
    }

    if (txn.status === 'pending' || txn.status === 'approved') {
      pendingSettlements += txn.amount;
    }

    if (txn.status === 'paid' && txn.date >= firstDayOfMonth) {
      paidThisMonth += txn.amount;
    }

    if (txn.type === 'commission' && txn.status === 'paid') {
      totalCommissionEarned += txn.amount;
    }
  });

  return {
    total,
    pendingSettlements,
    paidThisMonth,
    totalCommissionEarned,
  };
};

export const getTopEarners = (transactions: PaymentTransaction[], limit: number = 5) => {
  const earningsByPartner: Record<string, { name: string; amount: number }> = {};

  transactions
    .filter((txn) => txn.transactionType === 'credit' && txn.status === 'paid')
    .forEach((txn) => {
      if (!earningsByPartner[txn.partnerId]) {
        earningsByPartner[txn.partnerId] = {
          name: txn.partnerName,
          amount: 0,
        };
      }
      earningsByPartner[txn.partnerId].amount += txn.amount;
    });

  return Object.entries(earningsByPartner)
    .map(([id, data]) => ({ id, ...data }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit);
};

export const getMonthlyTransactionData = (
  transactions: PaymentTransaction[],
  months: number = 6,
  referenceDate: Date = new Date()
) => {
  const now = referenceDate;
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyData: { month: string; income: number; expense: number }[] = [];

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    const monthName = `${monthNames[date.getUTCMonth()]}'${String(date.getUTCFullYear()).slice(-2)}`;

    const monthTransactions = transactions.filter((txn) => {
      const txnDate = txn.date instanceof Date
        ? new Date(txn.date.toISOString())
        : new Date(`${txn.date}T00:00:00Z`);
      return (
        txnDate.getUTCMonth() === date.getUTCMonth() &&
        txnDate.getUTCFullYear() === date.getUTCFullYear() &&
        txn.status === 'paid'
      );
    });

    const income = monthTransactions
      .filter((txn) => txn.transactionType === 'credit')
      .reduce((sum, txn) => sum + txn.amount, 0);

    const expense = monthTransactions
      .filter((txn) => txn.transactionType === 'debit')
      .reduce((sum, txn) => sum + txn.amount, 0);

    monthlyData.push({ month: monthName, income, expense });
  }

  return monthlyData;
};
