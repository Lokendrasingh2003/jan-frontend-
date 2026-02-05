'use client';

import React, { ReactNode, useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Drawer,
  Typography,
  IconButton,
  Avatar,
  Badge,
  Menu,
  MenuItem,
  Chip,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Menu as MenuIcon,
  WarningAmber as AlertIcon,
  LocalHospital as EmergencyIcon,
  Business as PartnerIcon,
} from '@mui/icons-material';
import Sidebar from './Sidebar';

/* ---------------- TYPES ---------------- */

interface AdminLayoutProps {
  children: ReactNode;
  pageTitle?: string;
}

interface NotificationItem {
  id: string;
  title: string;
  type: 'Emergency' | 'Partner' | 'System';
  location?: string;
  date: string;
  read: boolean;
}

/* ---------------- CONSTANTS ---------------- */

const SIDEBAR_WIDTH = 260;

/* ---------------- MOCK NOTIFICATIONS ---------------- */

const initialNotifications: NotificationItem[] = [
  {
    id: 'N1',
    title: 'New Medical Emergency Reported',
    type: 'Emergency',
    location: 'Delhi',
    date: 'Today • 10:30 AM',
    read: false,
  },
  {
    id: 'N2',
    title: 'Partner Approval Request',
    type: 'Partner',
    location: 'Mumbai',
    date: 'Today • 9:15 AM',
    read: false,
  },
  {
    id: 'N3',
    title: 'Highway Incident Alert',
    type: 'System',
    location: 'NH-48',
    date: 'Yesterday • 6:45 PM',
    read: true,
  },
];

/* ---------------- COMPONENT ---------------- */

export default function AdminLayout({
  children,
  pageTitle = 'Dashboard',
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  React.useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'Emergency':
        return <EmergencyIcon fontSize="small" color="error" />;
      case 'Partner':
        return <PartnerIcon fontSize="small" color="primary" />;
      default:
        return <AlertIcon fontSize="small" color="warning" />;
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* SIDEBAR */}
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sx={{
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            backgroundColor: '#FFFFFF',
            borderRight: '1px solid #E5E7EB',
            paddingY: 2,
          },
        }}
      >
        <Sidebar />
      </Drawer>

      {/* MAIN CONTENT */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* TOPBAR */}
        <AppBar
          position="static"
          sx={{
            backgroundColor: '#FFFFFF',
            color: '#000',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            borderBottom: '3px solid #E67E22',
          }}
        >
          <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
            {/* LEFT */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {isMobile && (
                <IconButton onClick={() => setSidebarOpen(!sidebarOpen)}>
                  <MenuIcon />
                </IconButton>
              )}
              <Typography fontWeight={600} color="#001F5C">
                {pageTitle}
              </Typography>
            </Box>

            {/* RIGHT */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                <Badge badgeContent={unreadCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                PaperProps={{
                  sx: {
                    width: 360,
                    borderRadius: 2,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <Typography sx={{ px: 2, py: 1, fontWeight: 600 }}>
                  Notifications
                </Typography>
                <Divider />

                {notifications.map((n) => (
                  <MenuItem
                    key={n.id}
                    onClick={() => markAsRead(n.id)}
                    sx={{
                      alignItems: 'flex-start',
                      backgroundColor: n.read ? '#FFF' : '#F9FAFB',
                      gap: 1.5,
                    }}
                  >
                    {getIcon(n.type)}
                    <Box>
                      <Typography fontSize="14px" fontWeight={600}>
                        {n.title}
                      </Typography>
                      <Typography fontSize="12px" color="text.secondary">
                        {n.location} • {n.date}
                      </Typography>
                      {!n.read && (
                        <Chip
                          label="New"
                          size="small"
                          color="error"
                          sx={{ mt: 0.5 }}
                        />
                      )}
                    </Box>
                  </MenuItem>
                ))}
              </Menu>

              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: '#E67E22',
                  fontWeight: 600,
                }}
              >
                AD
              </Avatar>
            </Box>
          </Toolbar>
        </AppBar>

        {/* CONTENT */}
        <Box
          sx={{
            flex: 1,
            backgroundColor: '#F9FAFB',
            p: 3,
            overflow: 'auto',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
