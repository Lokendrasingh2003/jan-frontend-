'use client';

import React from 'react';
import { Box } from '@mui/material';
import { useRouter } from 'next/navigation';
import {
  People as PeopleIcon,
  LocalHospital as LocalHospitalIcon,
  Business as BusinessIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
} from '@mui/icons-material';
import { StatsCard } from '@/app/components/UI';
import { useAnimatedNumber } from '@/app/hooks';
import type { DashboardStats } from '@/app/types';

interface KPIData {
  title: string;
  value: number;
  icon: React.ReactElement;
  variant: 'primary' | 'error' | 'success' | 'warning';
  trend: {
    value: number;
    label: string;
  };
  route: string;
  subtitle: string;
}

interface KPISectionProps {
  stats?: DashboardStats;
}

export default function KPISection({ stats }: KPISectionProps) {
  const router = useRouter();
    // Use default values if stats not provided
    const statsData = stats || {
      totalUsers: 0,
      activeEmergencies: 0,
      partnersActive: 0,
      revenueThisMonth: 0,
      userGrowth: 0,
      emergencyGrowth: 0,
    };
  
  
  // Animated values using custom hook
  const totalUsers = useAnimatedNumber(statsData.totalUsers, 1500);
  const activeEmergencies = useAnimatedNumber(statsData.activeEmergencies, 1500);
  const partnersActive = useAnimatedNumber(statsData.partnersActive, 1500);
  const revenueThisMonth = useAnimatedNumber(statsData.revenueThisMonth, 1500);

  const kpiData: KPIData[] = [
    {
      title: 'Total Users',
      value: totalUsers,
      icon: <PeopleIcon fontSize="large" />,
      variant: 'primary',
      trend: {
        value: statsData.userGrowth,
        label: 'vs last month',
      },
      route: '/users',
      subtitle: 'Registered users',
    },
    {
      title: 'Active Emergencies',
      value: activeEmergencies,
      icon: <LocalHospitalIcon fontSize="large" />,
      variant: 'error',
      trend: {
        value: statsData.emergencyGrowth,
        label: 'vs last month',
      },
      route: '/emergencies',
      subtitle: 'Requires attention',
    },
    {
      title: 'Total Partners',
      value: partnersActive,
      icon: <BusinessIcon fontSize="large" />,
      variant: 'success',
      trend: {
        value: 8.4,
        label: 'vs last month',
      },
      route: '/partners',
      subtitle: 'Active partners',
    },
    {
      title: 'Wallet Balance',
      value: revenueThisMonth,
      icon: <AccountBalanceWalletIcon fontSize="large" />,
      variant: 'warning',
      trend: {
        value: 15.8,
        label: 'vs last month',
      },
      route: '/payments',
      subtitle: 'Total revenue',
    },
  ];

  const formatValue = (value: number, index: number) => {
    // Format wallet balance as currency
    if (index === 3) {
      return `₹${(value / 1000).toFixed(1)}K`;
    }

    // Format large numbers with commas
    return value.toLocaleString('en-IN');
  };

  const handleCardClick = (route: string) => {
    router.push(route);
  };

  return (
    <Box sx={{ mb: 4 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
          gap: 3,
        }}
      >
        {kpiData.map((kpi, index) => (
          <Box key={kpi.title}>
            <StatsCard
              title={kpi.title}
              value={formatValue(kpi.value, index)}
              icon={kpi.icon}
              variant={kpi.variant}
              trend={kpi.trend}
              subtitle={kpi.subtitle}
              onClick={() => handleCardClick(kpi.route)}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
