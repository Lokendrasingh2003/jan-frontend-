'use client';

import React from 'react';
import { Chip, ChipProps, alpha, Box } from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  FiberManualRecord as DotIcon,
} from '@mui/icons-material';

export type StatusType =
  | 'active'
  | 'inactive'
  | 'pending'
  | 'resolved'
  | 'rejected'
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'default';

export type ChipSize = 'small' | 'medium' | 'large';

export interface CustomChipProps extends Omit<ChipProps, 'size'> {
  status?: StatusType;
  size?: ChipSize;
  showIcon?: boolean;
  dotIndicator?: boolean;
}

const statusConfig: Record<
  StatusType,
  {
    color: string;
    bgcolor: string;
    icon: React.ReactElement;
    label?: string;
  }
> = {
  active: {
    color: '#2e7d32',
    bgcolor: '#e8f5e9',
    icon: <CheckCircleIcon />,
  },
  inactive: {
    color: '#616161',
    bgcolor: '#f5f5f5',
    icon: <CancelIcon />,
  },
  pending: {
    color: '#ed6c02',
    bgcolor: '#fff3e0',
    icon: <ScheduleIcon />,
  },
  resolved: {
    color: '#2e7d32',
    bgcolor: '#e8f5e9',
    icon: <CheckCircleIcon />,
  },
  rejected: {
    color: '#d32f2f',
    bgcolor: '#ffebee',
    icon: <CancelIcon />,
  },
  critical: {
    color: '#d32f2f',
    bgcolor: '#ffebee',
    icon: <ErrorIcon />,
  },
  high: {
    color: '#ed6c02',
    bgcolor: '#fff3e0',
    icon: <WarningIcon />,
  },
  medium: {
    color: '#0288d1',
    bgcolor: '#e3f2fd',
    icon: <InfoIcon />,
  },
  low: {
    color: '#616161',
    bgcolor: '#f5f5f5',
    icon: <DotIcon />,
  },
  success: {
    color: '#2e7d32',
    bgcolor: '#e8f5e9',
    icon: <CheckCircleIcon />,
  },
  error: {
    color: '#d32f2f',
    bgcolor: '#ffebee',
    icon: <ErrorIcon />,
  },
  warning: {
    color: '#ed6c02',
    bgcolor: '#fff3e0',
    icon: <WarningIcon />,
  },
  info: {
    color: '#0288d1',
    bgcolor: '#e3f2fd',
    icon: <InfoIcon />,
  },
  default: {
    color: '#616161',
    bgcolor: '#f5f5f5',
    icon: <DotIcon />,
  },
};

const sizeConfig: Record<ChipSize, { height: number; fontSize: string; iconSize: string }> = {
  small: {
    height: 24,
    fontSize: '0.75rem',
    iconSize: '0.875rem',
  },
  medium: {
    height: 32,
    fontSize: '0.875rem',
    iconSize: '1rem',
  },
  large: {
    height: 40,
    fontSize: '0.9375rem',
    iconSize: '1.125rem',
  },
};

export default function CustomChip({
  status = 'default',
  size = 'medium',
  label,
  showIcon = true,
  dotIndicator = false,
  sx,
  ...props
}: CustomChipProps) {
  const config = statusConfig[status];
  const sizes = sizeConfig[size];

  // Use status as label if no label provided
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  // Icon component with proper sizing
  const IconComponent = showIcon ? (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        '& svg': {
          fontSize: sizes.iconSize,
        },
      }}
    >
      {dotIndicator ? <DotIcon /> : config.icon}
    </Box>
  ) : undefined;

  return (
    <Chip
      label={displayLabel}
      icon={IconComponent}
      sx={{
        height: sizes.height,
        fontSize: sizes.fontSize,
        fontWeight: 500,
        color: config.color,
        bgcolor: config.bgcolor,
        border: `1px solid ${alpha(config.color, 0.3)}`,
        transition: 'all 0.2s ease',
        '& .MuiChip-icon': {
          color: config.color,
          ml: 1,
        },
        '& .MuiChip-label': {
          px: dotIndicator ? 1 : 1.5,
        },
        '&:hover': {
          bgcolor: alpha(config.color, 0.15),
          borderColor: config.color,
          transform: 'translateY(-1px)',
          boxShadow: `0 2px 8px ${alpha(config.color, 0.2)}`,
        },
        ...sx,
      }}
      {...props}
    />
  );
}
