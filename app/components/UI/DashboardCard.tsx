'use client';

import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  IconButton,
  Menu,
  MenuItem,
  Skeleton,
  Box,
  Collapse,
  useTheme,
  alpha,
  Divider,
  Typography,
} from '@mui/material';
import {
  MoreVert as MoreVertIcon,
  Refresh as RefreshIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';

export interface DashboardCardAction {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  color?: 'inherit' | 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
}

export interface DashboardCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: DashboardCardAction[];
  loading?: boolean;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  onRefresh?: () => void | Promise<void>;
  elevation?: number;
  headerColor?: string;
}

export default function DashboardCard({
  title,
  subtitle,
  children,
  actions = [],
  loading = false,
  collapsible = false,
  defaultCollapsed = false,
  onRefresh,
  elevation = 2,
  headerColor,
}: DashboardCardProps) {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [refreshing, setRefreshing] = useState(false);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleActionClick = (action: DashboardCardAction) => {
    action.onClick();
    handleMenuClose();
  };

  const handleRefresh = async () => {
    if (onRefresh && !refreshing) {
      setRefreshing(true);
      try {
        await onRefresh();
      } finally {
        setRefreshing(false);
      }
    }
  };

  return (
    <Card
      elevation={elevation}
      sx={{
        borderRadius: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        border: `1px solid ${theme.palette.divider}`,
        '&:hover': {
          boxShadow: theme.shadows[elevation + 2],
        },
      }}
    >
      {/* Card Header */}
      <CardHeader
        title={
          loading ? (
            <Skeleton variant="text" width="60%" height={28} />
          ) : (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: { xs: '1rem', sm: '1.125rem' },
              }}
            >
              {title}
            </Typography>
          )
        }
        subheader={
          loading ? (
            <Skeleton variant="text" width="40%" height={20} />
          ) : subtitle ? (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          ) : null
        }
        action={
          loading ? null : (
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              {/* Refresh Button */}
              {onRefresh && (
                <IconButton
                  onClick={handleRefresh}
                  disabled={refreshing}
                  size="small"
                  sx={{
                    transition: 'transform 0.3s ease',
                    transform: refreshing ? 'rotate(360deg)' : 'rotate(0deg)',
                    '&:hover': {
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  <RefreshIcon fontSize="small" />
                </IconButton>
              )}

              {/* Collapse Toggle */}
              {collapsible && (
                <IconButton
                  onClick={() => setCollapsed(!collapsed)}
                  size="small"
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                    },
                  }}
                >
                  {collapsed ? (
                    <ExpandMoreIcon fontSize="small" />
                  ) : (
                    <ExpandLessIcon fontSize="small" />
                  )}
                </IconButton>
              )}

              {/* Actions Menu */}
              {actions.length > 0 && (
                <>
                  <IconButton
                    onClick={handleMenuOpen}
                    size="small"
                    sx={{
                      '&:hover': {
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                      },
                    }}
                  >
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    PaperProps={{
                      elevation: 8,
                      sx: {
                        mt: 1,
                        minWidth: 180,
                        borderRadius: 2,
                      },
                    }}
                  >
                    {actions.map((action, index) => (
                      <MenuItem
                        key={index}
                        onClick={() => handleActionClick(action)}
                        sx={{
                          gap: 1.5,
                          py: 1.25,
                          color: action.color ? `${action.color}.main` : 'inherit',
                          '&:hover': {
                            bgcolor: alpha(
                              action.color && action.color !== 'inherit'
                                ? theme.palette[action.color].main
                                : theme.palette.primary.main,
                              0.08
                            ),
                          },
                        }}
                      >
                        {action.icon}
                        {action.label}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </Box>
          )
        }
        sx={{
          pb: 2,
          bgcolor: headerColor ? alpha(headerColor, 0.05) : 'transparent',
          borderBottom: headerColor ? `2px solid ${alpha(headerColor, 0.2)}` : 'none',
        }}
      />

      {/* Divider */}
      {!headerColor && <Divider />}

      {/* Card Content */}
      <Collapse in={!collapsed} timeout="auto" unmountOnExit>
        <CardContent
          sx={{
            flex: 1,
            pt: 2,
            '&:last-child': {
              pb: 2,
            },
          }}
        >
          {loading ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 1 }} />
              <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 1 }} />
              <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 1 }} />
            </Box>
          ) : (
            children
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
}
