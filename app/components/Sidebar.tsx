'use client';

import React from 'react';
import Image from 'next/image';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  WarningAmber as AlertIcon,
  QrCode2 as QrIcon,
  Campaign as BannersIcon,
  Business as PartnersIcon,
  Groups as VolunteerIcon,
  Payment as PaymentIcon,
  Feedback as GrievanceIcon,
  BarChart as ReportsIcon,
  Settings as SettingsIcon,
  Logout as LogOutIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  {
    label: 'Dashboard',
    icon: DashboardIcon,
    href: '/dashboard',
  },
  {
    label: 'Banners',
    icon: BannersIcon,
    href: '/banners',
  },
  {
    label: 'Emergencies',
    icon: AlertIcon,
    href: '/emergencies',
  },
  {
    label: 'QR Alerts',
    icon: QrIcon,
    href: '/qr-alerts',
  },
  
  {
    label: 'Partners',
    icon: PartnersIcon,
    href: '/partners',
  },
  {
    label: 'Volunteers',
    icon: VolunteerIcon,
    href: '/volunteers',
  },
  {
    label: 'Payments',
    icon: PaymentIcon,
    href: '/payments',
  },
  {
    label: 'Grievances',
    icon: GrievanceIcon,
    href: '/grievances',
  },
  {
    label: 'Reports',
    icon: ReportsIcon,
    href: '/reports',
  },
];

const bottomMenuItems = [
  {
    label: 'Settings',
    icon: SettingsIcon,
    href: '/settings',
  },
  {
    label: 'Logout',
    icon: LogOutIcon,
    href: '/logout',
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* LOGO SECTION */}
      <Box sx={{ paddingX: 2, marginBottom: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Image
          src="/jansetu-logo.svg"
          alt="Jan Setu Logo"
          width={50}
          height={50}
          priority
        />
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: '18px',
              color: '#001F5C',
              letterSpacing: '-0.5px',
              margin: 0,
            }}
          >
            Jan Setu
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: '#E67E22',
              fontSize: '11px',
              fontWeight: 600,
            }}
          >
            Admin
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ marginX: 2, marginBottom: 2 }} />

      {/* MAIN MENU */}
      <List sx={{ paddingX: 1, flex: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <ListItem key={item.label} disablePadding sx={{ marginBottom: 0.5 }}>
              <ListItemButton
                component={Link}
                href={item.href}
                className={pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href)) ? 'active' : ''}
                sx={{
                  borderRadius: '8px',
                  marginX: 1,
                  color: '#6B7280',
                  '&:hover': {
                    backgroundColor: '#F5F3FF',
                    color: '#001F5C',
                  },
                  '&.active': {
                    backgroundColor: '#EEE7FF',
                    color: '#001F5C',
                    fontWeight: 600,
                  },
                  paddingY: 1.5,
                  paddingX: 2,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: 'inherit',
                  }}
                >
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* BOTTOM MENU */}
      <Divider sx={{ marginX: 2, marginBottom: 2 }} />
      <List sx={{ paddingX: 1 }}>
        {bottomMenuItems.map((item) => {
          const Icon = item.icon;
          return (
            <ListItem key={item.label} disablePadding sx={{ marginBottom: 0.5 }}>
              <ListItemButton
                component={Link}
                href={item.href}
                className={pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href)) ? 'active' : ''}
                sx={{
                  borderRadius: '8px',
                  marginX: 1,
                  color: '#6B7280',
                  '&:hover': {
                    backgroundColor: '#F5F3FF',
                    color: '#001F5C',
                  },
                  paddingY: 1.5,
                  paddingX: 2,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: 'inherit',
                  }}
                >
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
