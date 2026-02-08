'use client';

import React, { useEffect, useState } from 'react';
import { Box, BoxProps } from '@mui/material';

interface FadeInProps extends BoxProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
}

/**
 * Fade-in animation wrapper component
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 600,
  sx,
  ...props
}: FadeInProps) {
  const [mounted, setMounted] = useState(true);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Start animation after mount
    const timer = setTimeout(() => setAnimate(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <Box
      {...props}
      sx={{
        opacity: 1, // Always visible
        transform: animate ? 'translateY(0)' : 'translateY(20px)',
        transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
