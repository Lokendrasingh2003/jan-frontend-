'use client';

import React from 'react';
import { Box, Typography, Button, useTheme, alpha } from '@mui/material';
import {
  Inbox as InboxIcon,
  SearchOff as SearchOffIcon,
  FolderOff as FolderOffIcon,
  ErrorOutline as ErrorOutlineIcon,
  CloudOff as CloudOffIcon,
  Assignment as AssignmentIcon,
} from '@mui/icons-material';

export type EmptyStateType = 'no-data' | 'no-results' | 'no-items' | 'error' | 'offline' | 'default';

export interface EmptyStateProps {
  type?: EmptyStateType;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'text' | 'outlined' | 'contained';
    color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  };
  size?: 'small' | 'medium' | 'large';
}

const typeConfig: Record<
  EmptyStateType,
  {
    icon: React.ReactElement;
    title: string;
    description: string;
  }
> = {
  'no-data': {
    icon: <InboxIcon />,
    title: 'No Data Available',
    description: 'There is no data to display at the moment.',
  },
  'no-results': {
    icon: <SearchOffIcon />,
    title: 'No Results Found',
    description: 'Try adjusting your search or filters to find what you are looking for.',
  },
  'no-items': {
    icon: <FolderOffIcon />,
    title: 'No Items',
    description: 'You have not added any items yet.',
  },
  error: {
    icon: <ErrorOutlineIcon />,
    title: 'Something Went Wrong',
    description: 'An error occurred while loading the data. Please try again.',
  },
  offline: {
    icon: <CloudOffIcon />,
    title: 'You Are Offline',
    description: 'Please check your internet connection and try again.',
  },
  default: {
    icon: <AssignmentIcon />,
    title: 'Nothing Here',
    description: 'There is nothing to show here right now.',
  },
};

const sizeConfig = {
  small: {
    iconSize: 48,
    titleVariant: 'body1' as const,
    descriptionVariant: 'body2' as const,
    spacing: 2,
  },
  medium: {
    iconSize: 64,
    titleVariant: 'h6' as const,
    descriptionVariant: 'body1' as const,
    spacing: 3,
  },
  large: {
    iconSize: 80,
    titleVariant: 'h5' as const,
    descriptionVariant: 'body1' as const,
    spacing: 4,
  },
};

export default function EmptyState({
  type = 'default',
  icon,
  title,
  description,
  action,
  size = 'medium',
}: EmptyStateProps) {
  const theme = useTheme();
  const config = typeConfig[type];
  const sizes = sizeConfig[size];

  const displayIcon = icon || config.icon;
  const displayTitle = title || config.title;
  const displayDescription = description || config.description;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        py: { xs: 6, sm: 8, md: 10 },
        px: 3,
      }}
    >
      {/* Icon Container */}
      <Box
        sx={{
          position: 'relative',
          mb: sizes.spacing,
        }}
      >
        {/* Background Circle */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: sizes.iconSize * 2,
            height: sizes.iconSize * 2,
            borderRadius: '50%',
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            animation: 'pulse 3s ease-in-out infinite',
            '@keyframes pulse': {
              '0%, 100%': {
                opacity: 0.5,
                transform: 'translate(-50%, -50%) scale(1)',
              },
              '50%': {
                opacity: 0.8,
                transform: 'translate(-50%, -50%) scale(1.05)',
              },
            },
          }}
        />

        {/* Icon */}
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: sizes.iconSize,
            height: sizes.iconSize,
            color: alpha(theme.palette.text.secondary, 0.6),
            '& svg': {
              fontSize: sizes.iconSize,
            },
          }}
        >
          {displayIcon}
        </Box>
      </Box>

      {/* Title */}
      <Typography
        variant={sizes.titleVariant}
        sx={{
          fontWeight: 600,
          color: 'text.primary',
          mb: 1,
        }}
      >
        {displayTitle}
      </Typography>

      {/* Description */}
      <Typography
        variant={sizes.descriptionVariant}
        sx={{
          color: 'text.secondary',
          maxWidth: 500,
          lineHeight: 1.6,
          mb: action ? 3 : 0,
        }}
      >
        {displayDescription}
      </Typography>

      {/* Action Button */}
      {action && (
        <Button
          onClick={action.onClick}
          variant={action.variant || 'contained'}
          color={action.color || 'primary'}
          sx={{
            mt: 2,
            minWidth: 140,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
            px: 3,
            py: 1,
            transition: 'all 0.2s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: theme.shadows[8],
            },
          }}
        >
          {action.label}
        </Button>
      )}
    </Box>
  );
}
