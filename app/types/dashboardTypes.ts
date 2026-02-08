// Dashboard Types and Interfaces

export interface DashboardStats {
  totalUsers: number;
  activeEmergencies: number;
  pendingGrievances: number;
  totalVolunteers: number;
  resolvedToday: number;
  revenueThisMonth: number;
  qrScansToday: number;
  partnersActive: number;
  userGrowth: number;
  emergencyGrowth: number;
  grievanceGrowth: number;
  volunteerGrowth: number;
}

export interface KPI {
  id: string;
  title: string;
  value: number | string;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: string;
  color: string;
  format?: 'number' | 'currency' | 'percentage';
}

export interface ChartDataPoint {
  month: string;
  count?: number;
  users?: number;
  value?: number;
  [key: string]: string | number | undefined;
}

export interface CategoryDistribution {
  category: string;
  value: number;
  color?: string;
}

export interface DashboardChartData {
  emergencyTrends: ChartDataPoint[];
  userGrowth: ChartDataPoint[];
  categoryDistribution: CategoryDistribution[];
}

export interface ActivityLog {
  id: string;
  type: 'emergency' | 'grievance' | 'user' | 'payment' | 'system';
  title: string;
  description: string;
  timestamp: Date;
  user?: {
    id: string;
    name: string;
    avatar?: string;
  };
  metadata?: Record<string, unknown>;
}

export interface RecentActivity extends ActivityLog {
  status: 'success' | 'warning' | 'error' | 'info';
  icon: string;
}
