'use client';

import React, { useState } from 'react';
import { Card, CardProps } from '@mui/material';

interface AnimatedCardProps extends CardProps {
  children: React.ReactNode;
  hoverScale?: number;
  hoverElevation?: number;
}

/**
 * Card component with smooth hover animations
 */
export default function AnimatedCard({
  children,
  hoverScale = 1.02,
  hoverElevation = 8,
  sx,
  ...props
}: AnimatedCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      {...props}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? `scale(${hoverScale})` : 'scale(1)',
        boxShadow: isHovered ? hoverElevation : 1,
        cursor: 'pointer',
        ...sx,
      }}
    >
      {children}
    </Card>
  );
}
