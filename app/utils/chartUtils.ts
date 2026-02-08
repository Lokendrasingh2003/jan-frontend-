import type { Transaction as PaymentTransaction } from '@/app/lib/payments';

export interface MonthlyChartPoint {
  month: string;
  income: number;
  expense: number;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const toUtcDate = (input: Date | string): Date => {
  if (input instanceof Date) {
    return new Date(input.toISOString());
  }
  const dateStr = input.includes('T') ? input : `${input}T00:00:00Z`;
  return new Date(dateStr);
};

export const buildMonthlyChartData = (
  transactions: PaymentTransaction[],
  months: number,
  referenceDate: Date | string
): MonthlyChartPoint[] => {
  const now = toUtcDate(referenceDate);
  const monthlyData: MonthlyChartPoint[] = [];

  for (let i = months - 1; i >= 0; i -= 1) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    const monthName = `${MONTH_NAMES[date.getUTCMonth()]}'${String(date.getUTCFullYear()).slice(-2)}`;

    const monthTransactions = transactions.filter((txn) => {
      const txnDate = toUtcDate(txn.date);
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

export const getRecentTransactions = (
  transactions: PaymentTransaction[],
  limit: number
): PaymentTransaction[] => {
  return [...transactions]
    .filter((t) => t.status === 'paid')
    .sort((a, b) => toUtcDate(b.date).getTime() - toUtcDate(a.date).getTime())
    .slice(0, limit);
};
