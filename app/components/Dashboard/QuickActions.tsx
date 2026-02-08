'use client';

import React from 'react';
import { Box, Typography, useTheme, alpha } from '@mui/material';
import { useRouter } from 'next/navigation';
import {
  Campaign as CampaignIcon,
  CheckCircle as CheckCircleIcon,
  QrCode as QrCodeIcon,
  Assessment as AssessmentIcon,
  AccountBalance as AccountBalanceIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { DashboardCard } from '@/app/components/UI';

interface QuickAction {
  title: string;
  icon: React.ReactElement;
  color: string;
  bgColor: string;
  route: string;
  description: string;
}

export default function QuickActions() {
  const theme = useTheme();
  const router = useRouter();

  const quickActions: QuickAction[] = [
    {
      title: 'Add New Banner',
      icon: <CampaignIcon />,
      color: theme.palette.primary.main,
      bgColor: alpha(theme.palette.primary.main, 0.1),
      route: '/banners',
      description: 'Create promotional banner',
    },
    {
      title: 'Approve Partner',
      icon: <CheckCircleIcon />,
      color: theme.palette.success.main,
      bgColor: alpha(theme.palette.success.main, 0.1),
      route: '/partners',
      description: 'Review pending partners',
    },
    {
      title: 'View QR Alerts',
      icon: <QrCodeIcon />,
      color: theme.palette.warning.main,
      bgColor: alpha(theme.palette.warning.main, 0.1),
      route: '/qr-alerts',
      description: 'Check QR scan alerts',
    },
    {
      title: 'Generate Report',
      icon: <AssessmentIcon />,
      color: theme.palette.info.main,
      bgColor: alpha(theme.palette.info.main, 0.1),
      route: '/reports',
      description: 'Create analytics report',
    },
    {
      title: 'Wallet Settlement',
      icon: <AccountBalanceIcon />,
      color: theme.palette.secondary.main,
      bgColor: alpha(theme.palette.secondary.main, 0.1),
      route: '/payments',
      description: 'Process settlements',
    },
    {
      title: 'Add Emergency',
      icon: <AddIcon />,
      color: theme.palette.error.main,
      bgColor: alpha(theme.palette.error.main, 0.1),
      route: '/emergencies',
      description: 'Report new emergency',
    },
  ];

  const handleActionClick = (route: string) => {
    router.push(route);
  };

  return (
    <DashboardCard
      title="Quick Actions"
      subtitle="Frequently used actions"
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        {quickActions.map((action) => (
          <Box
            key={action.title}
            onClick={() => handleActionClick(action.route)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 2,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              bgcolor: 'background.paper',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: 4,
                bgcolor: action.color,
                transform: 'scaleY(0)',
                transformOrigin: 'top',
                transition: 'transform 0.2s ease',
              },
              '&:hover': {
                bgcolor: alpha(action.color, 0.04),
                borderColor: action.color,
                transform: 'translateX(4px)',
                boxShadow: `0 4px 12px ${alpha(action.color, 0.15)}`,
                '&::before': {
                  transform: 'scaleY(1)',
                },
                '& .action-icon': {
                  transform: 'scale(1.1)',
                  bgcolor: action.color,
                  color: '#fff',
                },
              },
              '&:active': {
                transform: 'translateX(2px)',
              },
            }}
          >
            {/* Icon Container */}
            <Box
              className="action-icon"
              sx={{
                width: 48,
                height: 48,
                minWidth: 48,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: action.bgColor,
                color: action.color,
                transition: 'all 0.2s ease',
                '& svg': {
                  fontSize: 24,
                },
              }}
            >
              {action.icon}
            </Box>

            {/* Text Content */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  mb: 0.25,
                  color: 'text.primary',
                }}
              >
                {action.title}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.75rem',
                  display: 'block',
                }}
              >
                {action.description}
              </Typography>
            </Box>

            {/* Arrow Icon */}
            <Box
              sx={{
                color: 'text.secondary',
                transition: 'transform 0.2s ease',
                '.MuiBox-root:hover &': {
                  transform: 'translateX(4px)',
                  color: action.color,
                },
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Box>
          </Box>
        ))}
      </Box>
    </DashboardCard>
  );
}
