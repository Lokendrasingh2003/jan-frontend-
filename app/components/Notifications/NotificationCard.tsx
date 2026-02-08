'use client';

import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Collapse,
  Badge,
} from '@mui/material';
import {
  Emergency as EmergencyIcon,
  QrCodeScanner as QrIcon,
  Handshake as PartnerIcon,
  Notifications as SystemIcon,
  Payment as PaymentIcon,
  Assessment as ReportIcon,
  ExpandMore as ExpandMoreIcon,
  Circle as CircleIcon,
} from '@mui/icons-material';
import { Notification, formatTimeAgo, getNotificationTypeLabel } from '@/app/lib/notifications';

interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead?: (id: string) => void;
  onAction?: (notification: Notification) => void;
  compact?: boolean;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onMarkAsRead,
  onAction,
  compact = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  const getIcon = () => {
    const iconProps = { 
      sx: { fontSize: compact ? 20 : 24 }
    };
    
    switch (notification.type) {
      case 'emergency':
        return <EmergencyIcon {...iconProps} color="error" />;
      case 'qr_scan':
        return <QrIcon {...iconProps} color="primary" />;
      case 'partner_request':
        return <PartnerIcon {...iconProps} color="secondary" />;
      case 'system':
        return <SystemIcon {...iconProps} color="info" />;
      case 'payment':
        return <PaymentIcon {...iconProps} color="success" />;
      case 'report':
        return <ReportIcon {...iconProps} color="warning" />;
      default:
        return <SystemIcon {...iconProps} />;
    }
  };

  const getPriorityColor = () => {
    switch (notification.priority) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };

  const handleCardClick = () => {
    if (!notification.read && onMarkAsRead) {
      onMarkAsRead(notification.id);
    }
    if (!compact) {
      setExpanded(!expanded);
    }
  };

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAction) {
      onAction(notification);
    }
  };

  return (
    <Card
      sx={{
        mb: compact ? 1 : 2,
        cursor: compact ? 'pointer' : 'default',
        bgcolor: notification.read ? 'background.paper' : 'action.hover',
        border: '1px solid',
        borderColor: notification.read ? 'divider' : 'primary.light',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          boxShadow: 2,
          transform: 'translateY(-2px)',
        },
      }}
      onClick={compact ? handleCardClick : undefined}
    >
      <CardContent sx={{ p: compact ? 1.5 : 2, '&:last-child': { pb: compact ? 1.5 : 2 } }}>
        <Box sx={{ display: 'flex', gap: compact ? 1.5 : 2 }}>
          {/* Icon */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              pt: 0.5,
            }}
          >
            <Badge
              color={getPriorityColor()}
              variant="dot"
              invisible={notification.priority === 'low'}
              sx={{
                '& .MuiBadge-badge': {
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  top: 2,
                  right: 2,
                },
              }}
            >
              {getIcon()}
            </Badge>
          </Box>

          {/* Content */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 1,
                mb: 0.5,
              }}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography
                    variant={compact ? 'body2' : 'subtitle2'}
                    sx={{
                      fontWeight: notification.read ? 400 : 600,
                      flex: 1,
                      minWidth: 0,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {notification.title}
                  </Typography>
                  {!notification.read && (
                    <CircleIcon
                      sx={{
                        fontSize: 8,
                        color: 'primary.main',
                        flexShrink: 0,
                      }}
                    />
                  )}
                </Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mb: compact ? 0.5 : 1 }}
                >
                  {getNotificationTypeLabel(notification.type)} • {formatTimeAgo(notification.timestamp)}
                </Typography>
              </Box>

              {!compact && (
                <IconButton
                  size="small"
                  onClick={() => setExpanded(!expanded)}
                  sx={{
                    transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                    flexShrink: 0,
                  }}
                >
                  <ExpandMoreIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

            {/* Message preview */}
            <Typography
              variant={compact ? 'caption' : 'body2'}
              color="text.secondary"
              sx={{
                display: '-webkit-box',
                WebkitLineClamp: compact ? 2 : expanded ? 'unset' : 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                mb: compact ? 0 : expanded ? 2 : 0,
              }}
            >
              {notification.message}
            </Typography>

            {/* Expanded content */}
            {!compact && (
              <Collapse in={expanded} timeout="auto" unmountOnExit>
                <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                  {notification.metadata && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                        Additional Details:
                      </Typography>
                      {Object.entries(notification.metadata).map(([key, value]) => (
                        <Box key={key} sx={{ display: 'flex', gap: 1, mb: 0.5 }}>
                          <Typography variant="caption" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                            {key.replace(/_/g, ' ')}:
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {String(value)}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  )}

                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {notification.actionUrl && notification.actionLabel && (
                      <Button
                        size="small"
                        variant="contained"
                        onClick={handleActionClick}
                      >
                        {notification.actionLabel}
                      </Button>
                    )}
                    {!notification.read && onMarkAsRead && (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMarkAsRead(notification.id);
                        }}
                      >
                        Mark as Read
                      </Button>
                    )}
                  </Box>
                </Box>
              </Collapse>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
