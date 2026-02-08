'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  Chip,
  FormControl,
  InputLabel,
  Select,
  SelectChangeEvent,
  MenuItem,
  Card,
  CardContent,
  CardActions,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
  Visibility as ViewIcon,
  CheckCircle as CheckCircleIcon,
  Phone as PhoneIcon,
  Key as KeyIcon,
  PhoneAndroid as PhoneAndroidIcon,
  Laptop as LaptopIcon,
  Pets as PetsIcon,
  LocalParking as ParkingIcon,
  Traffic as TrafficIcon,
  QrCode2 as QrIcon,
  LocationOn as LocationIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import StatsCard from '@/app/components/UI/StatsCard';
import QRTypeCard from '@/app/components/QRAlerts/QRTypeCard';
import QRAlertDetailsDialog from '@/app/components/QRAlerts/QRAlertDetailsDialog';
import ResolveDialog from '@/app/components/QRAlerts/ResolveDialog';
import {
  QRAlert,
  QRAlertType,
  QRAlertStatus,
  mockQRAlerts,
  getQRAlertTypeLabel,
  getQRAlertStats,
  getTypeBreakdown,
} from '@/app/lib/qrAlerts';
import { formatTimeAgo } from '@/app/lib/notifications';
import { ResolveData } from '@/app/components/QRAlerts/ResolveDialog';

const QRAlertsPage: React.FC = () => {
  const [alerts, setAlerts] = useState<QRAlert[]>(mockQRAlerts);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<QRAlertType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<QRAlertStatus | 'all'>('all');
  const [selectedAlert, setSelectedAlert] = useState<QRAlert | null>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [resolveDialogOpen, setResolveDialogOpen] = useState(false);

  // Stats
  const stats = getQRAlertStats(alerts);
  const typeBreakdown = getTypeBreakdown(alerts);

  // Filter alerts
  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.qrCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.scannerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.itemDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || alert.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || alert.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalCount = filteredAlerts.length;

  const handleViewDetails = (alert: QRAlert) => {
    setSelectedAlert(alert);
    setDetailsDialogOpen(true);
  };

  const handleResolveClick = (alert: QRAlert) => {
    setSelectedAlert(alert);
    setResolveDialogOpen(true);
  };

  const handleResolve = (alertId: string, data: ResolveData) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? {
              ...alert,
              status: 'resolved' as QRAlertStatus,
              resolutionNote: data.resolutionNote,
              returnedToOwner: data.returnedToOwner,
              contactedScanner: data.contactedScanner,
              timeline: [
                ...alert.timeline,
                {
                  id: `T${alert.timeline.length + 1}`,
                  timestamp: new Date(),
                  action: 'Alert Resolved',
                  actor: 'Admin User',
                  notes: data.resolutionNote,
                },
              ],
            }
          : alert
      )
    );
    setResolveDialogOpen(false);
  };

  const handleContactScanner = () => {
    if (selectedAlert) {
      alert(`Calling scanner: ${selectedAlert.scannerPhone}`);
    }
  };

  const handleContactOwner = () => {
    if (selectedAlert) {
      alert(`Calling owner: ${selectedAlert.ownerPhone}`);
    }
  };

  const handleExport = () => {
    // Mock export to CSV
    alert('Exporting to CSV...');
  };

  const handleRefresh = () => {
    alert('Refreshing data...');
  };

  const handleTypeClick = (type: QRAlertType | null) => {
    setTypeFilter(type || 'all');
  };

  const theme = useTheme();

  const getTypeIcon = (type: QRAlertType) => {
    const iconProps = { fontSize: 'medium' as const };
    switch (type) {
      case 'key_chain':
        return <KeyIcon {...iconProps} />;
      case 'mobile':
        return <PhoneAndroidIcon {...iconProps} />;
      case 'laptop':
        return <LaptopIcon {...iconProps} />;
      case 'dog':
        return <PetsIcon {...iconProps} />;
      case 'wrong_parking':
        return <ParkingIcon {...iconProps} />;
      case 'highway_nhai':
        return <TrafficIcon {...iconProps} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: QRAlertStatus): 'error' | 'success' | 'warning' => {
    switch (status) {
      case 'active':
        return 'error';
      case 'resolved':
        return 'success';
      case 'pending':
        return 'warning';
      default:
        return 'warning';
    }
  };

  const getTypeColor = (type: QRAlertType) => {
    const colors: Record<QRAlertType, string> = {
      key_chain: theme.palette.warning.main,
      mobile: theme.palette.primary.main,
      laptop: theme.palette.info.main,
      dog: theme.palette.success.main,
      wrong_parking: theme.palette.error.main,
      highway_nhai: theme.palette.warning.main,
    };
    return colors[type] || theme.palette.grey[500];
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, minHeight: '100vh' }}>
      {/* Hero Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 1 }}>
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                mb: 0.5,
                fontSize: { xs: '1.75rem', sm: '2.5rem' },
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              QR Scan Alerts
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 500 }}>
              Real-time monitoring and resolution of QR code scan alerts across all locations
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Refresh alerts">
              <IconButton
                onClick={handleRefresh}
                color="primary"
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <RefreshIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export to CSV">
              <IconButton
                onClick={handleExport}
                color="primary"
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <DownloadIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      {/* Summary Cards */}
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Overview
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 3,
          mb: 4,
        }}
      >
        <StatsCard
          title="QR Scans Today"
          value={stats.scansToday.toString()}
          subtitle="Total scans"
          icon={<QrIcon />}
          color="primary"
        />
        <StatsCard
          title="Active Alerts"
          value={stats.activeAlerts.toString()}
          subtitle="Needs attention"
          icon={<TimeIcon />}
          color="error"
        />
        <StatsCard
          title="Resolved Alerts"
          value={stats.resolvedAlerts.toString()}
          subtitle="Completed"
          icon={<CheckCircleIcon />}
          color="success"
        />
        <StatsCard
          title="Most Common Type"
          value={stats.mostCommonType}
          subtitle="Alert category"
          icon={<FilterIcon />}
          color="warning"
        />
      </Box>

      {/* Alert Types Breakdown */}
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Alert type insights
      </Typography>
      <Box sx={{ mb: 4 }}>
        <QRTypeCard typeBreakdown={typeBreakdown} onTypeClick={handleTypeClick} />
      </Box>

      {/* Filters */}
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
        Filters
      </Typography>
      <Box
        sx={{
          bgcolor: 'background.paper',
          borderRadius: 2.5,
          border: '1px solid',
          borderColor: 'divider',
          p: 2.5,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          gap: 2,
          boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <TextField
          placeholder="Search alerts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />

        <FormControl size="small" fullWidth>
          <InputLabel>Type</InputLabel>
          <Select
            value={typeFilter}
            onChange={(e: SelectChangeEvent) =>
              setTypeFilter(e.target.value as QRAlertType | 'all')
            }
            label="Type"
          >
            <MenuItem value="all">All Types</MenuItem>
            <MenuItem value="key_chain">Key Chain</MenuItem>
            <MenuItem value="mobile">Mobile</MenuItem>
            <MenuItem value="laptop">Laptop</MenuItem>
            <MenuItem value="dog">Pet/Dog</MenuItem>
            <MenuItem value="wrong_parking">Wrong Parking</MenuItem>
            <MenuItem value="highway_nhai">Highway/NHAI</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" fullWidth>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            onChange={(e: SelectChangeEvent) =>
              setStatusFilter(e.target.value as QRAlertStatus | 'all')
            }
            label="Status"
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="resolved">Resolved</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
          </Select>
        </FormControl>

        <Chip
          label={`${totalCount} alerts`}
          color="primary"
          variant="outlined"
          sx={{ fontWeight: 600, gridColumn: { xs: 'span 1', sm: 'span 2' } }}
        />
      </Box>

      {/* Alerts Grid */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Active Alerts
        </Typography>
        <Chip label={`${totalCount} total`} color="primary" variant="outlined" size="small" />
      </Box>

      {filteredAlerts.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
            px: 2,
            bgcolor: 'background.paper',
            borderRadius: 3,
            border: '1px dashed',
            borderColor: 'divider',
          }}
        >
          <QrIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No alerts found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Try adjusting your filters or search query
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 2.5,
          }}
        >
          {filteredAlerts.map((alert) => (
            <Card
              key={alert.id}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 2.5,
                border: '1px solid',
                borderColor: 'divider',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                overflow: 'hidden',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
                  borderColor: getTypeColor(alert.type),
                },
              }}
            >
              <CardContent sx={{ pb: 1.5, flex: 1 }}>
                {/* Header with Type and Status */}
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: alpha(getTypeColor(alert.type), 0.12),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: getTypeColor(alert.type),
                    }}
                  >
                    {getTypeIcon(alert.type)}
                  </Box>
                  <Chip
                    label={alert.status.toUpperCase()}
                    color={getStatusColor(alert.status)}
                    size="small"
                    sx={{ height: 24, fontSize: '0.7rem', fontWeight: 700 }}
                  />
                </Box>

                {/* Type and QR Code */}
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                  {getQRAlertTypeLabel(alert.type)}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace' }}>
                  {alert.qrCode}
                </Typography>

                {/* Details */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', fontSize: '0.875rem' }}>
                    <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {alert.scannerName}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', fontSize: '0.875rem' }}>
                    <LocationIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {alert.scannerLocation}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', fontSize: '0.875rem' }}>
                    <TimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary">
                      {formatTimeAgo(new Date(alert.timeScanned))}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>

              {/* Actions */}
              <CardActions sx={{ pt: 0, gap: 1, justifyContent: 'flex-end' }}>
                <Tooltip title="View Details">
                  <IconButton
                    size="small"
                    onClick={() => handleViewDetails(alert)}
                    color="primary"
                    sx={{
                      border: '1px solid',
                      borderColor: 'primary.light',
                      borderRadius: 1,
                      '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.08) },
                    }}
                  >
                    <ViewIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                {alert.status !== 'resolved' && (
                  <Tooltip title="Resolve">
                    <IconButton
                      size="small"
                      onClick={() => handleResolveClick(alert)}
                      color="success"
                      sx={{
                        border: '1px solid',
                        borderColor: 'success.light',
                        borderRadius: 1,
                        '&:hover': { bgcolor: alpha(theme.palette.success.main, 0.08) },
                      }}
                    >
                      <CheckCircleIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Contact Scanner">
                  <IconButton
                    size="small"
                    onClick={() => alert(`Calling: ${alert.scannerPhone}`)}
                    color="secondary"
                    sx={{
                      border: '1px solid',
                      borderColor: 'secondary.light',
                      borderRadius: 1,
                      '&:hover': { bgcolor: alpha(theme.palette.secondary.main, 0.08) },
                    }}
                  >
                    <PhoneIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}

      {/* Dialogs */}
      <QRAlertDetailsDialog
        open={detailsDialogOpen}
        onClose={() => setDetailsDialogOpen(false)}
        alert={selectedAlert}
        onResolve={() => {
          setDetailsDialogOpen(false);
          if (selectedAlert) {
            handleResolveClick(selectedAlert);
          }
        }}
        onContactScanner={handleContactScanner}
        onContactOwner={handleContactOwner}
      />

      <ResolveDialog
        open={resolveDialogOpen}
        onClose={() => setResolveDialogOpen(false)}
        alert={selectedAlert}
        onResolve={handleResolve}
      />
    </Box>
  );
};

export default QRAlertsPage;
