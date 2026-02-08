'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  InputBase,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Breadcrumbs,
  Link,
  useTheme,
  useMediaQuery,
  alpha,
  Divider,
  ListItemIcon,
  Tooltip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
  AccountCircle as AccountCircleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  NavigateNext as NavigateNextIcon,
} from '@mui/icons-material';
import { useSidebar } from '@/app/contexts/SidebarContext';
import { useTheme as useThemeContext } from '@/app/contexts/ThemeContext';
import { SIDEBAR_CONFIG } from '@/app/lib/constants';
import NotificationPanel from '@/app/components/Notifications/NotificationPanel';

interface TopBarProps {
  sidebarCollapsed?: boolean;
}

export default function TopBar({ sidebarCollapsed = false }: TopBarProps) {
  const theme = useTheme();
  const pathname = usePathname();
  const { toggleSidebar } = useSidebar();
  const { mode, toggleTheme } = useThemeContext();
  const isMobileView = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  const [searchValue, setSearchValue] = useState('');

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    // TODO: Implement logout logic
    console.log('Logout clicked');
  };

  // Generate breadcrumbs from pathname
  const generateBreadcrumbs = () => {
    const paths = pathname.split('/').filter((x) => x);
    const breadcrumbs = [
      { label: 'Home', href: '/dashboard' },
      ...paths.map((path, index) => ({
        label: path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' '),
        href: `/${paths.slice(0, index + 1).join('/')}`,
      })),
    ];
    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Calculate sidebar width for proper positioning
  const drawerWidth = isMobileView 
    ? 0 
    : sidebarCollapsed 
      ? SIDEBAR_CONFIG.collapsedWidth 
      : SIDEBAR_CONFIG.width;

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: isMobileView ? '100%' : `calc(100% - ${drawerWidth}px)`,
        ml: isMobileView ? 0 : `${drawerWidth}px`,
        bgcolor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${theme.palette.divider}`,
        transition: theme.transitions.create(['width', 'margin'], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
      }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, sm: 70 } }}>
        {/* Mobile Menu Toggle */}
        {isMobileView && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleSidebar}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Title & Breadcrumbs */}
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{
              fontWeight: 700,
              color: theme.palette.primary.main,
              display: { xs: 'none', sm: 'block' },
            }}
          >
            JAN Admin Panel
          </Typography>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
            sx={{
              display: { xs: 'none', md: 'flex' },
              '& .MuiBreadcrumbs-separator': {
                mx: 0.5,
              },
            }}
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return isLast ? (
                <Typography
                  key={crumb.href}
                  color="text.primary"
                  sx={{ fontSize: 13, fontWeight: 500 }}
                >
                  {crumb.label}
                </Typography>
              ) : (
                <Link
                  key={crumb.href}
                  underline="hover"
                  color="inherit"
                  href={crumb.href}
                  sx={{ fontSize: 13, fontWeight: 400 }}
                >
                  {crumb.label}
                </Link>
              );
            })}
          </Breadcrumbs>
        </Box>

        {/* Search Bar */}
        {!isMobileView && (
          <Box
            sx={{
              position: 'relative',
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.05),
              border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                borderColor: alpha(theme.palette.primary.main, 0.2),
              },
              '&:focus-within': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                borderColor: theme.palette.primary.main,
                boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
              mr: 2,
              width: { sm: 200, md: 300 },
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <Box
              sx={{
                padding: theme.spacing(0, 2),
                height: '100%',
                position: 'absolute',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon sx={{ color: theme.palette.text.secondary, fontSize: 20 }} />
            </Box>
            <InputBase
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              sx={{
                color: 'inherit',
                width: '100%',
                '& .MuiInputBase-input': {
                  padding: theme.spacing(1.25, 1.25, 1.25, 0),
                  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                  fontSize: 14,
                  transition: theme.transitions.create('width'),
                  width: '100%',
                },
              }}
            />
          </Box>
        )}

        {/* Theme Toggle */}
        <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
          <IconButton
            onClick={toggleTheme}
            color="inherit"
            sx={{
              mx: 0.5,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            {mode === 'dark' ? (
              <Brightness7Icon sx={{ fontSize: 22 }} />
            ) : (
              <Brightness4Icon sx={{ fontSize: 22 }} />
            )}
          </IconButton>
        </Tooltip>

        {/* Notifications */}
        <NotificationPanel />

        {/* User Profile */}
        <Tooltip title="Account settings">
          <IconButton
            onClick={handleOpenUserMenu}
            sx={{
              ml: 1,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: theme.palette.primary.main,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              AD
            </Avatar>
          </IconButton>
        </Tooltip>

        {/* User Menu */}
        <Menu
          anchorEl={anchorElUser}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{
            elevation: 3,
            sx: {
              mt: 1.5,
              minWidth: 200,
              borderRadius: 2,
              boxShadow: theme.shadows[8],
            },
          }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="subtitle2" fontWeight={600}>
              Admin User
            </Typography>
            <Typography variant="caption" color="text.secondary">
              admin@janplatform.com
            </Typography>
          </Box>
          <Divider />
          <MenuItem
            onClick={handleCloseUserMenu}
            sx={{
              py: 1.25,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            <ListItemIcon>
              <AccountCircleIcon fontSize="small" />
            </ListItemIcon>
            Profile
          </MenuItem>
          <MenuItem
            onClick={handleCloseUserMenu}
            sx={{
              py: 1.25,
              '&:hover': {
                bgcolor: alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            <ListItemIcon>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            Settings
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={handleLogout}
            sx={{
              py: 1.25,
              color: theme.palette.error.main,
              '&:hover': {
                bgcolor: alpha(theme.palette.error.main, 0.08),
              },
            }}
          >
            <ListItemIcon>
              <LogoutIcon fontSize="small" color="error" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
