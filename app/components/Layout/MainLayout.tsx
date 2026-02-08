'use client';

import React, { useState } from 'react';
import { Box, Container, useTheme, useMediaQuery, Paper, Typography, Link as MuiLink } from '@mui/material';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { SIDEBAR_CONFIG } from '@/app/lib/constants';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const theme = useTheme();
  const isMobileView = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleCollapse = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  // Calculate content margin based on sidebar state
  const drawerWidth = isMobileView 
    ? 0 
    : sidebarCollapsed 
      ? SIDEBAR_CONFIG.collapsedWidth 
      : SIDEBAR_CONFIG.width;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: theme.palette.background.default,
      }}
    >
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
      />

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: isMobileView ? '100%' : `calc(100% - ${drawerWidth}px)`,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        {/* Top Bar */}
        <TopBar sidebarCollapsed={sidebarCollapsed} />

        {/* Toolbar Spacer */}
        <Box
          sx={{
            minHeight: { xs: 64, sm: 70 },
          }}
        />

        {/* Page Content */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            p: { xs: 2, sm: 3 },
          }}
        >
          <Container
            maxWidth={false}
            disableGutters
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {children}
          </Container>
        </Box>

        {/* Footer */}
        <Paper
          elevation={0}
          sx={{
            mt: 'auto',
            py: 2,
            px: 3,
            borderTop: `1px solid ${theme.palette.divider}`,
            bgcolor: theme.palette.background.paper,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 1,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} JAN Platform. All rights reserved.
            </Typography>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                flexWrap: 'wrap',
              }}
            >
              <MuiLink
                href="#"
                variant="body2"
                color="text.secondary"
                underline="hover"
                sx={{
                  '&:hover': {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                Privacy Policy
              </MuiLink>
              <MuiLink
                href="#"
                variant="body2"
                color="text.secondary"
                underline="hover"
                sx={{
                  '&:hover': {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                Terms of Service
              </MuiLink>
              <MuiLink
                href="#"
                variant="body2"
                color="text.secondary"
                underline="hover"
                sx={{
                  '&:hover': {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                Contact Support
              </MuiLink>
              <Typography variant="body2" color="text.secondary">
                Version 1.0.0
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
