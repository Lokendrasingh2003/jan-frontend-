'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Skeleton,
  useTheme,
  alpha,
  CardActionArea,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
} from '@mui/icons-material';

export type StatsCardVariant = 'primary' | 'success' | 'warning' | 'error' | 'info';

export interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    label?: string;
  };
  variant?: StatsCardVariant;
  loading?: boolean;
  onClick?: () => void;
  subtitle?: string;
}

const variantColors = {
  primary: {
    main: '#1976d2',
    light: '#42a5f5',
    dark: '#1565c0',
  },
  success: {
    main: '#2e7d32',
    light: '#4caf50',
    dark: '#1b5e20',
  },
  warning: {
    main: '#ed6c02',
    light: '#ff9800',
    dark: '#e65100',
  },
  error: {
    main: '#d32f2f',
    light: '#ef5350',
    dark: '#c62828',
  },
  info: {
    main: '#0288d1',
    light: '#03a9f4',
    dark: '#01579b',
  },
};

export default function StatsCard({
  title,
  value,
  icon,
  trend,
  variant = 'primary',
  loading = false,
  onClick,
  subtitle,
}: StatsCardProps) {
  const theme = useTheme();
  const colors = variantColors[variant];

  const isPositiveTrend = trend && trend.value >= 0;
  const TrendIcon = isPositiveTrend ? TrendingUpIcon : TrendingDownIcon;

  const content = (
    <CardContent
      sx={{
        p: 3,
        '&:last-child': {
          pb: 3,
        },
      }}
    >
      {loading ? (
        <>
          <Skeleton variant="text" width="60%" height={24} />
          <Skeleton variant="text" width="40%" height={48} sx={{ mt: 1 }} />
          <Skeleton variant="text" width="30%" height={20} sx={{ mt: 1 }} />
        </>
      ) : (
        <>
          {/* Header with Icon */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontSize: 12,
              }}
            >
              {title}
            </Typography>
            {icon && (
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: alpha(colors.main, 0.1),
                  color: colors.main,
                  transition: 'all 0.3s ease',
                  '& svg': {
                    fontSize: 28,
                  },
                }}
              >
                {icon}
              </Box>
            )}
          </Box>

          {/* Value */}
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: theme.palette.text.primary,
              mb: 1,
              fontSize: { xs: '2rem', sm: '2.5rem' },
            }}
          >
            {value}
          </Typography>

          {/* Trend & Subtitle */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            {trend && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1,
                  py: 0.25,
                  borderRadius: 1,
                  bgcolor: alpha(
                    isPositiveTrend ? theme.palette.success.main : theme.palette.error.main,
                    0.1
                  ),
                  color: isPositiveTrend ? theme.palette.success.main : theme.palette.error.main,
                }}
              >
                <TrendIcon sx={{ fontSize: 16 }} />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  {isPositiveTrend ? '+' : ''}
                  {trend.value}%
                </Typography>
                {trend.label && (
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: 11,
                      opacity: 0.8,
                    }}
                  >
                    {trend.label}
                  </Typography>
                )}
              </Box>
            )}
            {subtitle && (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontSize: 12,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
        </>
      )}
    </CardContent>
  );

  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 3,
        boxShadow: theme.shadows[2],
        transition: 'all 0.3s ease',
        cursor: onClick ? 'pointer' : 'default',
        border: `1px solid ${alpha(colors.main, 0.1)}`,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${colors.main} 0%, ${colors.light} 100%)`,
          transition: 'height 0.3s ease',
        },
        '&:hover': onClick
          ? {
              boxShadow: theme.shadows[8],
              transform: 'translateY(-4px)',
              '&::before': {
                height: 6,
              },
            }
          : {},
      }}
    >
      {onClick ? (
        <CardActionArea onClick={onClick} sx={{ height: '100%' }}>
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  );
}
