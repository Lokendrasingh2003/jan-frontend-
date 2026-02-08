'use client';

import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { dashboardAPI, emergencyAPI, bannerAPI } from '@/app/services/api';
import KPISection from '@/app/components/Dashboard/KPISection';
import RecentEmergencies from '@/app/components/Dashboard/RecentEmergencies';
import QuickActions from '@/app/components/Dashboard/QuickActions';
import IncidentChart from '@/app/components/Dashboard/IncidentChart';
import RevenueChart from '@/app/components/Dashboard/RevenueChart';
import BannerCarousel from '@/app/components/Dashboard/BannerCarousel';
import { FadeIn, ErrorBoundary } from '@/app/components/UI';
import { usePageTransition } from '@/app/hooks';

export default function DashboardPage() {
  const isMounted = usePageTransition();
  
  // Fetch dashboard stats using React Query
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: () => dashboardAPI.getStats(),
  });

  // Fetch recent emergencies
  const { data: emergenciesData, isLoading: emergenciesLoading } = useQuery({
    queryKey: ['emergencies', { limit: 5 }],
    queryFn: () => emergencyAPI.getEmergencies(),
  });

  // Fetch banners
  const { data: bannersData, isLoading: bannersLoading } = useQuery({
    queryKey: ['banners'],
    queryFn: () => bannerAPI.getBanners(),
  });

  const isLoading = statsLoading || emergenciesLoading || bannersLoading;

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress size={48} />
      </Box>
    );
  }

  return (
    <ErrorBoundary>
      <Box 
        sx={{ 
          p: { xs: 2, sm: 3 },
          opacity: isMounted ? 1 : 0,
          transition: 'opacity 0.3s ease-in',
        }}
      >
        {/* Page Header */}
        <FadeIn>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 0.5,
                fontSize: { xs: '1.75rem', sm: '2.125rem' },
              }}
            >
              Dashboard Overview
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Welcome back! Here&apos;s what&apos;s happening with your platform today.
            </Typography>
          </Box>
        </FadeIn>

        {/* KPI Cards Section */}
        <FadeIn delay={100}>
          <KPISection stats={stats} />
        </FadeIn>

        {/* Banner Carousel - Full Width */}
        <FadeIn delay={200}>
          <Box sx={{ mb: 3 }}>
            <BannerCarousel banners={bannersData || []} />
          </Box>
        </FadeIn>

        {/* Main Content Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: 'repeat(12, 1fr)' },
            gap: 3,
          }}
        >
          {/* Charts Section - Left Column */}
          <Box sx={{ gridColumn: { xs: 'span 1', lg: 'span 8' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Incident Chart */}
              <FadeIn delay={300}>
                <IncidentChart />
              </FadeIn>

              {/* Revenue Chart */}
              <FadeIn delay={400}>
                <RevenueChart />
              </FadeIn>
            </Box>
          </Box>

          {/* Side Column - Right */}
          <Box sx={{ gridColumn: { xs: 'span 1', lg: 'span 4' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* Quick Actions */}
              <FadeIn delay={300}>
                <QuickActions />
              </FadeIn>

              {/* Recent Emergencies */}
              <FadeIn delay={400}>
                <RecentEmergencies emergencies={emergenciesData?.slice(0, 5) || []} />
              </FadeIn>
            </Box>
          </Box>
        </Box>
      </Box>
    </ErrorBoundary>
  );
}
