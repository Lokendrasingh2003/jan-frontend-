'use client';

import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { BarChart as ReportsIcon, Lightbulb as LightbulbIcon } from '@mui/icons-material';

export default function ReportsPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        textAlign: 'center',
        paddingX: 3,
      }}
    >
      <Box
        sx={{
          backgroundColor: '#F5F3FF',
          padding: 4,
          borderRadius: '16px',
          marginBottom: 3,
          display: 'inline-flex',
        }}
      >
        <ReportsIcon sx={{ fontSize: 80, color: '#001F5C' }} />
      </Box>

      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: '#001F5C',
          marginBottom: 2,
        }}
      >
        Reports
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: '#6B7280',
          fontSize: '16px',
          marginBottom: 1,
          maxWidth: '500px',
        }}
      >
        Analytics, reporting, and data visualization tools coming soon.
      </Typography>

      <Typography
        variant="caption"
        sx={{
          color: '#9CA3AF',
          fontSize: '14px',
          marginBottom: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <LightbulbIcon sx={{ fontSize: 16 }} />
        We&apos;re building something great
      </Typography>

      <Button
        variant="contained"
        sx={{
          backgroundColor: '#E67E22',
          color: '#FFFFFF',
          fontWeight: 600,
          textTransform: 'none',
          borderRadius: '8px',
          paddingX: 3,
          paddingY: 1.5,
          '&:hover': {
            backgroundColor: '#D46D11',
          },
        }}
      >
        Notify Me When Ready
      </Button>
    </Box>
  );
}
