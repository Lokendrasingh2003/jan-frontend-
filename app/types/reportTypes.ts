export interface DateRange {
  label: string;
  value: 'today' | 'last7days' | 'lastMonth' | 'lastQuarter' | 'custom';
  startDate?: Date;
  endDate?: Date;
}

export interface ExportFormat {
  label: string;
  value: 'pdf' | 'csv' | 'excel';
  icon: string;
}

export interface EmergencyStats {
  totalEmergencies: number;
  avgResponseTime: number;
  resolutionRate: number;
  byType: {
    type: string;
    count: number;
    percentage: number;
  }[];
  byLocation: {
    location: string;
    count: number;
  }[];
  overTime: {
    date: string;
    count: number;
  }[];
  byHour: {
    hour: number;
    day: string;
    intensity: number;
  }[];
}

export interface PartnerPerformance {
  id: string;
  name: string;
  type: 'State' | 'District';
  revenue: number;
  commission: number;
  activeUsers: number;
  referrals: number;
  rating: number;
  revenueGrowth: number;
}

export interface FinancialSummary {
  totalIncome: number;
  totalCommission: number;
  netRevenue: number;
  pendingSettlements: number;
  incomeVsExpense: {
    month: string;
    income: number;
    expense: number;
  }[];
  commissionBreakdown: {
    partnerType: string;
    amount: number;
  }[];
  monthlyTrend: {
    month: string;
    revenue: number;
  }[];
}

export interface ReportType {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}
