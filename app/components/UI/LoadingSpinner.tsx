'use client';

import React from 'react';
import {
  Box,
  CircularProgress,
  Backdrop,
  Typography,
  useTheme,
  alpha,
} from '@mui/material';

export type LoadingSize = 'small' | 'medium' | 'large';
export type LoadingVariant = 'overlay' | 'inline' | 'fullscreen';

export interface LoadingSpinnerProps {
  variant?: LoadingVariant;
  size?: LoadingSize;
  color?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'inherit';
  text?: string;
  open?: boolean;
}

const sizeMap: Record<LoadingSize, number> = {
  small: 24,
  medium: 40,
  large: 60,
};

export default function LoadingSpinner({
  variant = 'inline',
  size = 'medium',
  color = 'primary',
  text,
  open = true,
}: LoadingSpinnerProps) {
  const theme = useTheme();

  // Inline variant - just the spinner
  if (variant === 'inline') {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          p: 2,
        }}
      >
        <CircularProgress size={sizeMap[size]} color={color} thickness={4} />
        {text && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontWeight: 500 }}
          >
            {text}
          </Typography>
        )}
      </Box>
    );
  }

  // Overlay variant - covers the parent container
  if (variant === 'overlay') {
    if (!open) return null;

    return (
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          bgcolor: alpha(theme.palette.background.default, 0.8),
          backdropFilter: 'blur(4px)',
          zIndex: 1,
          borderRadius: 'inherit',
        }}
      >
        <CircularProgress size={sizeMap[size]} color={color} thickness={4} />
        {text && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontWeight: 500 }}
          >
            {text}
          </Typography>
        )}
      </Box>
    );
  }

  // Fullscreen variant - covers entire screen
  if (variant === 'fullscreen') {
    return (
      <Backdrop
        sx={{
          color: '#fff',
          zIndex: theme.zIndex.drawer + 1,
          backdropFilter: 'blur(4px)',
          bgcolor: alpha(theme.palette.background.default, 0.9),
        }}
        open={open}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Box
            sx={{
              position: 'relative',
              display: 'inline-flex',
            }}
          >
            {/* Background glow effect */}
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: sizeMap[size] * 1.8,
                height: sizeMap[size] * 1.8,
                borderRadius: '50%',
                bgcolor: color !== 'inherit' ? alpha(theme.palette[color].main, 0.2) : alpha(theme.palette.primary.main, 0.2),
                filter: 'blur(20px)',
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': {
                    opacity: 0.6,
                    transform: 'translate(-50%, -50%) scale(1)',
                  },
                  '50%': {
                    opacity: 1,
                    transform: 'translate(-50%, -50%) scale(1.1)',
                  },
                },
              }}
            />
            <CircularProgress size={sizeMap[size]} color={color} thickness={4} />
          </Box>
          {text && (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 500,
                color: theme.palette.text.primary,
                textAlign: 'center',
                animation: 'fadeIn 0.5s ease-in',
                '@keyframes fadeIn': {
                  from: { opacity: 0 },
                  to: { opacity: 1 },
                },
              }}
            >
              {text}
            </Typography>
          )}
        </Box>
      </Backdrop>
    );
  }

  return null;
}
