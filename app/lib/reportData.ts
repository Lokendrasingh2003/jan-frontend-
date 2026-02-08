import { EmergencyStats, PartnerPerformance, FinancialSummary } from '../types/reportTypes';

// Mock data for Emergency Report
export const getEmergencyStats = (): EmergencyStats => {
  return {
    totalEmergencies: 1247,
    avgResponseTime: 12.5,
    resolutionRate: 87.3,
    byType: [
      { type: 'Medical', count: 456, percentage: 36.6 },
      { type: 'Fire', count: 289, percentage: 23.2 },
      { type: 'Police', count: 312, percentage: 25.0 },
      { type: 'Disaster', count: 190, percentage: 15.2 },
    ],
    byLocation: [
      { location: 'Patna', count: 342 },
      { location: 'Gaya', count: 287 },
      { location: 'Muzaffarpur', count: 234 },
      { location: 'Bhagalpur', count: 198 },
      { location: 'Darbhanga', count: 186 },
    ],
    overTime: [
      { date: '2026-01-01', count: 45 },
      { date: '2026-01-02', count: 52 },
      { date: '2026-01-03', count: 38 },
      { date: '2026-01-04', count: 61 },
      { date: '2026-01-05', count: 48 },
      { date: '2026-01-06', count: 43 },
      { date: '2026-01-07', count: 55 },
      { date: '2026-01-08', count: 49 },
      { date: '2026-01-09', count: 57 },
      { date: '2026-01-10', count: 52 },
    ],
    byHour: [
      { hour: 0, day: 'Monday', intensity: 12 },
      { hour: 1, day: 'Monday', intensity: 8 },
      { hour: 2, day: 'Monday', intensity: 5 },
      { hour: 3, day: 'Monday', intensity: 4 },
      { hour: 4, day: 'Monday', intensity: 6 },
      { hour: 5, day: 'Monday', intensity: 9 },
      { hour: 6, day: 'Monday', intensity: 15 },
      { hour: 7, day: 'Monday', intensity: 22 },
      { hour: 8, day: 'Monday', intensity: 28 },
      { hour: 9, day: 'Monday', intensity: 32 },
      { hour: 10, day: 'Monday', intensity: 35 },
      { hour: 11, day: 'Monday', intensity: 30 },
      { hour: 12, day: 'Monday', intensity: 38 },
      { hour: 13, day: 'Monday', intensity: 34 },
      { hour: 14, day: 'Monday', intensity: 31 },
      { hour: 15, day: 'Monday', intensity: 29 },
      { hour: 16, day: 'Monday', intensity: 33 },
      { hour: 17, day: 'Monday', intensity: 36 },
      { hour: 18, day: 'Monday', intensity: 40 },
      { hour: 19, day: 'Monday', intensity: 35 },
      { hour: 20, day: 'Monday', intensity: 28 },
      { hour: 21, day: 'Monday', intensity: 22 },
      { hour: 22, day: 'Monday', intensity: 18 },
      { hour: 23, day: 'Monday', intensity: 14 },
    ],
  };
};

// Mock data for Partner Performance
export const getPartnerPerformance = (): PartnerPerformance[] => {
  return [
    {
      id: '1',
      name: 'Bihar State Partnership',
      type: 'State',
      revenue: 5420000,
      commission: 271000,
      activeUsers: 3456,
      referrals: 892,
      rating: 4.8,
      revenueGrowth: 23.5,
    },
    {
      id: '2',
      name: 'Patna District Office',
      type: 'District',
      revenue: 3210000,
      commission: 160500,
      activeUsers: 2103,
      referrals: 456,
      rating: 4.6,
      revenueGrowth: 18.2,
    },
    {
      id: '3',
      name: 'Gaya District Office',
      type: 'District',
      revenue: 2850000,
      commission: 142500,
      activeUsers: 1875,
      referrals: 389,
      rating: 4.5,
      revenueGrowth: 15.7,
    },
    {
      id: '4',
      name: 'Muzaffarpur District Office',
      type: 'District',
      revenue: 2450000,
      commission: 122500,
      activeUsers: 1654,
      referrals: 312,
      rating: 4.4,
      revenueGrowth: 12.3,
    },
    {
      id: '5',
      name: 'Bhagalpur District Office',
      type: 'District',
      revenue: 2180000,
      commission: 109000,
      activeUsers: 1432,
      referrals: 278,
      rating: 4.3,
      revenueGrowth: 10.8,
    },
  ];
};

// Mock data for Financial Report
export const getFinancialSummary = (): FinancialSummary => {
  return {
    totalIncome: 16110000,
    totalCommission: 805500,
    netRevenue: 15304500,
    pendingSettlements: 345000,
    incomeVsExpense: [
      { month: 'Aug', income: 2100000, expense: 650000 },
      { month: 'Sep', income: 2350000, expense: 720000 },
      { month: 'Oct', income: 2580000, expense: 780000 },
      { month: 'Nov', income: 2720000, expense: 820000 },
      { month: 'Dec', income: 2890000, expense: 870000 },
      { month: 'Jan', income: 3470000, expense: 1050000 },
    ],
    commissionBreakdown: [
      { partnerType: 'State Partners', amount: 271000 },
      { partnerType: 'District Partners', amount: 534500 },
    ],
    monthlyTrend: [
      { month: 'Aug', revenue: 1450000 },
      { month: 'Sep', revenue: 1630000 },
      { month: 'Oct', revenue: 1800000 },
      { month: 'Nov', revenue: 1900000 },
      { month: 'Dec', revenue: 2020000 },
      { month: 'Jan', revenue: 2420000 },
    ],
  };
};
