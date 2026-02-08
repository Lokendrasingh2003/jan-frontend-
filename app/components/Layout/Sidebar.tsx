'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  Collapse,
  IconButton,
  Divider,
  alpha,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  LocalHospital as LocalHospitalIcon,
  QrCode2 as QrCode2Icon,
  Business as BusinessIcon,
  AccountBalanceWallet as AccountBalanceWalletIcon,
  Campaign as CampaignIcon,
  Assessment as AssessmentIcon,
  ReportProblem as ReportProblemIcon,
  ExpandLess,
  ExpandMore,
  ChevronLeft,
  ChevronRight,
} from '@mui/icons-material';
import { useSidebar } from '@/app/contexts/SidebarContext';
import { SIDEBAR_CONFIG } from '@/app/lib/constants';

interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: string | number;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: <DashboardIcon />,
  },
  {
    id: 'emergencies',
    label: 'Emergencies',
    path: '/emergencies',
    icon: <LocalHospitalIcon />,
    badge: 'urgent',
  },
  {
    id: 'qr-alerts',
    label: 'QR Alerts',
    path: '/qr-alerts',
    icon: <QrCode2Icon />,
  },
  {
    id: 'grievances',
    label: 'Grievances',
    path: '/grievances',
    icon: <ReportProblemIcon />,
  },
  {
    id: 'partners',
    label: 'Partners',
    path: '/partners',
    icon: <BusinessIcon />,
  },
  {
    id: 'payments',
    label: 'Payments & Wallet',
    path: '/payments',
    icon: <AccountBalanceWalletIcon />,
  },
  {
    id: 'banners',
    label: 'Banners',
    path: '/banners',
    icon: <CampaignIcon />,
  },
  {
    id: 'reports',
    label: 'Reports',
    path: '/reports',
    icon: <AssessmentIcon />,
  },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function Sidebar({ collapsed = false, onToggleCollapse }: SidebarProps) {
  const theme = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, isMobile, closeSidebar } = useSidebar();
  const isMobileView = useMediaQuery(theme.breakpoints.down('md'));
  
  const [expandedItems, setExpandedItems] = React.useState<string[]>([]);

  const handleItemClick = (item: MenuItem) => {
    if (item.children) {
      // Toggle expansion for items with children
      setExpandedItems((prev) =>
        prev.includes(item.id)
          ? prev.filter((id) => id !== item.id)
          : [...prev, item.id]
      );
    } else {
      // Navigate to the path
      router.push(item.path);
      // Close sidebar on mobile after navigation
      if (isMobileView) {
        closeSidebar();
      }
    }
  };

  const isItemActive = (item: MenuItem): boolean => {
    if (item.path === pathname) return true;
    if (item.children) {
      return item.children.some((child) => child.path === pathname);
    }
    return false;
  };

  const renderMenuItem = (item: MenuItem, depth: number = 0) => {
    const isActive = isItemActive(item);
    const isExpanded = expandedItems.includes(item.id);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <React.Fragment key={item.id}>
        <ListItem
          disablePadding
          sx={{
            mb: 0.5,
            px: 2,
          }}
        >
          <ListItemButton
            onClick={() => handleItemClick(item)}
            selected={isActive}
            sx={{
              borderRadius: 2,
              minHeight: 48,
              pl: depth > 0 ? 4 : 2,
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                transform: 'translateX(4px)',
              },
              '&.Mui-selected': {
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                color: theme.palette.primary.main,
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.16),
                },
                '& .MuiListItemIcon-root': {
                  color: theme.palette.primary.main,
                },
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: collapsed && !isMobileView ? 0 : 40,
                color: isActive ? theme.palette.primary.main : 'inherit',
                transition: 'all 0.2s ease-in-out',
              }}
            >
              {item.icon}
            </ListItemIcon>
            
            {(!collapsed || isMobileView) && (
              <>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: isActive ? 600 : 500,
                  }}
                />
                
                {item.badge && (
                  <Box
                    sx={{
                      px: 1,
                      py: 0.25,
                      borderRadius: 1,
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      bgcolor: item.badge === 'urgent' 
                        ? theme.palette.secondary.main 
                        : theme.palette.primary.main,
                      color: '#fff',
                    }}
                  >
                    {item.badge}
                  </Box>
                )}
                
                {hasChildren && (
                  isExpanded ? <ExpandLess /> : <ExpandMore />
                )}
              </>
            )}
          </ListItemButton>
        </ListItem>

        {hasChildren && (!collapsed || isMobileView) && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children!.map((child) => renderMenuItem(child, depth + 1))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  const drawerContent = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: theme.palette.background.paper,
      }}
    >
      {/* Logo/Brand Section */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed && !isMobileView ? 'center' : 'space-between',
          minHeight: 64,
          transition: 'all 0.2s ease-in-out',
        }}
      >
        {(!collapsed || isMobileView) ? (
          <>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 18,
                  boxShadow: theme.shadows[3],
                }}
              >
                JAN
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.2,
                  }}
                >
                  JAN Platform
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: theme.palette.text.secondary,
                    fontSize: 10,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  Admin Panel
                </Typography>
              </Box>
            </Box>
            {!isMobileView && onToggleCollapse && (
              <IconButton
                size="small"
                onClick={onToggleCollapse}
                sx={{
                  border: `1px solid ${theme.palette.divider}`,
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                <ChevronLeft />
              </IconButton>
            )}
          </>
        ) : (
          <IconButton
            size="small"
            onClick={onToggleCollapse}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            <ChevronRight />
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* Navigation Menu */}
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          py: 2,
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-track': {
            bgcolor: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            bgcolor: alpha(theme.palette.primary.main, 0.2),
            borderRadius: '3px',
            '&:hover': {
              bgcolor: alpha(theme.palette.primary.main, 0.3),
            },
          },
        }}
      >
        <List component="nav" disablePadding>
          {menuItems.map((item) => renderMenuItem(item))}
        </List>
      </Box>

      <Divider />

      {/* Footer Section */}
      {(!collapsed || isMobileView) && (
        <Box
          sx={{
            p: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © 2026 JAN Platform
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Version 1.0.0
          </Typography>
        </Box>
      )}
    </Box>
  );

  const drawerWidth = collapsed && !isMobileView 
    ? SIDEBAR_CONFIG.collapsedWidth 
    : SIDEBAR_CONFIG.width;

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={isOpen}
        onClose={closeSidebar}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          '& .MuiDrawer-paper': {
            width: SIDEBAR_CONFIG.width,
            boxSizing: 'border-box',
            borderRight: 'none',
            boxShadow: theme.shadows[8],
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          borderRight: `1px solid ${theme.palette.divider}`,
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflowX: 'hidden',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
