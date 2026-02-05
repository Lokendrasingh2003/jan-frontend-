'use client';

import React from 'react';
import { Box, Typography, Card, Grid } from '@mui/material';
import {
  People as UsersIcon,
  Groups as VolunteersIcon,
  WarningAmber as ActiveEmergencyIcon,
  CheckCircle as ResolvedEmergencyIcon,
  TrendingUp as TrendingIcon,
  Dns as ActivityIcon,
} from '@mui/icons-material';
// import Carousel from '../components/Carousel';
// import { AdminDashboardSlide } from '../types/dashboard';
import BannerManager from '../components/BannerManager';

export default function DashboardPage() {


  const stats = [
    {
      title: 'Total Users',
      value: '2,543',
      change: '+12%',
      icon: UsersIcon,
      color: '#E67E22',
    },
    {
      title: 'Total Volunteers',
      value: '1,847',
      change: '+8%',
      icon: VolunteersIcon,
      color: '#001F5C',
    },
    {
      title: 'Active Emergencies',
      value: '23',
      change: '+5',
      icon: ActiveEmergencyIcon,
      color: '#DC2626',
    },
    {
      title: 'Resolved Emergencies',
      value: '1,234',
      change: '+89',
      icon: ResolvedEmergencyIcon,
      color: '#10B981',
    },
    {
      title: 'Response Rate',
      value: '98.5%',
      change: '+2.1%',
      icon: TrendingIcon,
      color: '#3B82F6',
    },
    {
      title: 'System Uptime',
      value: '99.9%',
      change: 'Stable',
      icon: ActivityIcon,
      color: '#8B5CF6',
    },
  ];

  return (
    <Box>
      {/* PAGE HEADER */}
      <Box sx={{ marginBottom: 5 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: '#001F5C',
            marginBottom: 1,
            letterSpacing: '-0.5px',
          }}
        >
          Admin Dashboard
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: '#6B7280',
            fontSize: '14px',
          }}
        >
          Welcome back! Here&apos;s your platform overview.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {/* SECTION DIVIDER / SPACING */}
          <Box sx={{ marginBottom: 4 }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: '#001F5C',
                fontSize: '18px',
                letterSpacing: '-0.5px',
              }}
            >
              Platform Overview
            </Typography>
          </Box>
          {/* STATS GRID SECTION */}
          <Grid container spacing={3}>
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Grid item xs={12} sm={6} md={4} lg={4} key={stat.title}>
                  <Card
                    sx={{
                      padding: 3,
                      borderRadius: '12px',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
                      border: '1px solid #E5E7EB',
                      backgroundColor: '#FFFFFF',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    {/* ICON BOX */}
                    <Box
                      sx={{
                        backgroundColor: `${stat.color}15`,
                        padding: 1.5,
                        borderRadius: '10px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 2,
                      }}
                    >
                      <Icon sx={{ color: stat.color, fontSize: 32 }} />
                    </Box>

                    {/* CONTENT */}
                    <Box>
                      {/* LABEL */}
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#6B7280',
                          fontSize: '13px',
                          fontWeight: 500,
                          display: 'block',
                          marginBottom: 1,
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                        }}
                      >
                        {stat.title}
                      </Typography>

                      {/* MAIN VALUE */}
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          fontSize: '32px',
                          color: '#001F5C',
                          marginBottom: 1,
                          lineHeight: 1,
                        }}
                      >
                        {stat.value}
                      </Typography>

                      {/* CHANGE / TREND */}
                      <Typography
                        variant="caption"
                        sx={{
                          color: stat.color,
                          fontSize: '12px',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        <TrendingIcon sx={{ fontSize: '14px' }} />
                        {stat.change}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Grid>
        {/* Right side column intentionally left empty or for future widgets */}
      </Grid>
    </Box>
  );
}
