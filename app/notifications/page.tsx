'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Button,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  CheckCircle as CheckAllIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import NotificationCard from '@/app/components/Notifications/NotificationCard';
import { Notification, mockNotifications } from '@/app/lib/notifications';
import { useRouter } from 'next/navigation';

type TabValue = 'all' | 'emergency' | 'qr_scan' | 'partner_request' | 'system' | 'payment' | 'report';

const NotificationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabValue>('all');
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'read' | 'unread'>('all');
  const router = useRouter();

  const handleTabChange = (_event: React.SyntheticEvent, newValue: TabValue) => {
    setActiveTab(newValue);
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => {
        const matchesTab = activeTab === 'all' || notification.type === activeTab;
        const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             notification.message.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = selectedFilter === 'all' ||
                             (selectedFilter === 'read' && notification.read) ||
                             (selectedFilter === 'unread' && !notification.read);
        
        if (matchesTab && matchesSearch && matchesFilter) {
          return { ...notification, read: true };
        }
        return notification;
      })
    );
  };

  const handleDeleteAll = () => {
    setNotifications((prev) =>
      prev.filter((notification) => {
        const matchesTab = activeTab === 'all' || notification.type === activeTab;
        const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             notification.message.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = selectedFilter === 'all' ||
                             (selectedFilter === 'read' && notification.read) ||
                             (selectedFilter === 'unread' && !notification.read);
        
        return !(matchesTab && matchesSearch && matchesFilter && notification.read);
      })
    );
  };

  const handleNotificationAction = (notification: Notification) => {
    if (notification.actionUrl) {
      router.push(notification.actionUrl);
    }
  };

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const handleFilterSelect = (filter: 'all' | 'read' | 'unread') => {
    setSelectedFilter(filter);
    handleFilterClose();
  };

  // Filter notifications
  const filteredNotifications = notifications.filter((notification) => {
    const matchesTab = activeTab === 'all' || notification.type === activeTab;
    const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' ||
                         (selectedFilter === 'read' && notification.read) ||
                         (selectedFilter === 'unread' && !notification.read);
    
    return matchesTab && matchesSearch && matchesFilter;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;
  const readNotifications = filteredNotifications.filter((n) => n.read);

  const tabs = [
    { value: 'all' as TabValue, label: 'All', count: notifications.length },
    { value: 'emergency' as TabValue, label: 'Emergency Alerts', count: notifications.filter((n) => n.type === 'emergency').length },
    { value: 'qr_scan' as TabValue, label: 'QR Scans', count: notifications.filter((n) => n.type === 'qr_scan').length },
    { value: 'partner_request' as TabValue, label: 'Partner Requests', count: notifications.filter((n) => n.type === 'partner_request').length },
    { value: 'payment' as TabValue, label: 'Payments', count: notifications.filter((n) => n.type === 'payment').length },
    { value: 'system' as TabValue, label: 'System Alerts', count: notifications.filter((n) => n.type === 'system').length },
  ];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Notifications
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Stay updated with all your alerts and notifications
        </Typography>
      </Box>

      {/* Stats */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mb: 3,
          flexWrap: 'wrap',
        }}
      >
        <Chip
          label={`${notifications.length} Total`}
          color="default"
          variant="outlined"
        />
        <Chip
          label={`${unreadCount} Unread`}
          color="primary"
          variant={unreadCount > 0 ? 'filled' : 'outlined'}
        />
        <Chip
          label={`${notifications.length - unreadCount} Read`}
          color="success"
          variant="outlined"
        />
      </Box>

      {/* Tabs */}
      <Box
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          mb: 3,
        }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              minHeight: 48,
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {tab.label}
                  <Chip
                    label={tab.count}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.7rem',
                      bgcolor: activeTab === tab.value ? 'primary.main' : 'action.hover',
                      color: activeTab === tab.value ? 'primary.contrastText' : 'text.secondary',
                    }}
                  />
                </Box>
              }
            />
          ))}
        </Tabs>
      </Box>

      {/* Actions Bar */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mb: 3,
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <TextField
          placeholder="Search notifications..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ minWidth: 250, flex: 1, maxWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FilterIcon />}
            onClick={handleFilterClick}
            sx={{ textTransform: 'none' }}
          >
            {selectedFilter === 'all' ? 'All' : selectedFilter === 'read' ? 'Read' : 'Unread'}
          </Button>
          <Menu
            anchorEl={filterAnchorEl}
            open={Boolean(filterAnchorEl)}
            onClose={handleFilterClose}
          >
            <MenuItem onClick={() => handleFilterSelect('all')}>
              All Notifications
            </MenuItem>
            <MenuItem onClick={() => handleFilterSelect('unread')}>
              Unread Only
            </MenuItem>
            <MenuItem onClick={() => handleFilterSelect('read')}>
              Read Only
            </MenuItem>
          </Menu>

          {unreadCount > 0 && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<CheckAllIcon />}
              onClick={handleMarkAllAsRead}
              sx={{ textTransform: 'none' }}
            >
              Mark All Read
            </Button>
          )}
          {readNotifications.length > 0 && (
            <Button
              variant="outlined"
              size="small"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDeleteAll}
              sx={{ textTransform: 'none' }}
            >
              Delete Read
            </Button>
          )}
        </Box>
      </Box>

      {/* Notifications List */}
      <Box>
        {filteredNotifications.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 8,
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                bgcolor: 'action.hover',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
            </Box>
            <Typography variant="h6" color="text.secondary">
              No notifications found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {searchQuery
                ? 'Try adjusting your search or filters'
                : 'You\'re all caught up!'}
            </Typography>
          </Box>
        ) : (
          filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkAsRead={handleMarkAsRead}
              onAction={handleNotificationAction}
            />
          ))
        )}
      </Box>
    </Box>
  );
};

export default NotificationsPage;
