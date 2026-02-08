'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Chip,
  Divider,
  IconButton,
  Avatar,
  Tab,
  Tabs,
  Paper,
} from '@mui/material';
import {
  Close as CloseIcon,
  Key as KeyIcon,
  PhoneAndroid as PhoneIcon,
  Laptop as LaptopIcon,
  Pets as PetsIcon,
  LocalParking as ParkingIcon,
  Traffic as TrafficIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  Phone as PhoneCallIcon,
  Email as EmailIcon,
  Home as HomeIcon,
  CheckCircle as CheckCircleIcon,
  ContactPhone as ContactPhoneIcon,
  Flag as FlagIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import { QRAlert, getQRAlertTypeLabel } from '@/app/lib/qrAlerts';
import { formatTimeAgo } from '@/app/lib/notifications';

interface QRAlertDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  alert: QRAlert | null;
  onResolve: () => void;
  onContactScanner: () => void;
  onContactOwner: () => void;
}

const QRAlertDetailsDialog: React.FC<QRAlertDetailsDialogProps> = ({
  open,
  onClose,
  alert,
  onResolve,
  onContactScanner,
  onContactOwner,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!alert) return null;

  const getTypeIcon = (type: string) => {
    const iconProps = { sx: { fontSize: 40 } };
    switch (type) {
      case 'key_chain':
        return <KeyIcon {...iconProps} color="warning" />;
      case 'mobile':
        return <PhoneIcon {...iconProps} color="primary" />;
      case 'laptop':
        return <LaptopIcon {...iconProps} color="info" />;
      case 'dog':
        return <PetsIcon {...iconProps} color="success" />;
      case 'wrong_parking':
        return <ParkingIcon {...iconProps} color="error" />;
      case 'highway_nhai':
        return <TrafficIcon {...iconProps} color="warning" />;
      default:
        return <FlagIcon {...iconProps} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'error';
      case 'resolved':
        return 'success';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle sx={{ pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flex: 1 }}>
            <Avatar
              sx={{
                bgcolor: 'action.hover',
                width: 56,
                height: 56,
              }}
            >
              {getTypeIcon(alert.type)}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {getQRAlertTypeLabel(alert.type)}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mt: 0.5, alignItems: 'center', flexWrap: 'wrap' }}>
                <Typography variant="body2" color="text.secondary">
                  QR Code: <strong>{alert.qrCode}</strong>
                </Typography>
                <Chip
                  label={alert.status.toUpperCase()}
                  color={getStatusColor(alert.status)}
                  size="small"
                  sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }}
                />
              </Box>
            </Box>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <Divider />

      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        variant="fullWidth"
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 500,
          },
        }}
      >
        <Tab label="Details" />
        <Tab label="Scanner" />
        <Tab label="Owner" />
        <Tab label="Timeline" />
      </Tabs>

      <DialogContent sx={{ p: 3 }}>
        {/* Details Tab */}
        {activeTab === 0 && (
          <Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    bgcolor: 'action.hover',
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <FlagIcon color="primary" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Alert Information
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Alert ID
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {alert.id}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Type
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {getQRAlertTypeLabel(alert.type)}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Time Scanned
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {alert.timeScanned.toLocaleString()} ({formatTimeAgo(alert.timeScanned)})
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Status
                      </Typography>
                      <Chip
                        label={alert.status.toUpperCase()}
                        color={getStatusColor(alert.status)}
                        size="small"
                        sx={{ mt: 0.5 }}
                      />
                    </Box>
                  </Box>
                </Paper>
              </Box>

              <Box>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    bgcolor: 'action.hover',
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <LocationIcon color="error" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Location
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {alert.scannerLocation}
                  </Typography>
                  <Box
                    sx={{
                      mt: 2,
                      height: 150,
                      bgcolor: 'background.paper',
                      borderRadius: 1,
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Map placeholder - Integrate Google Maps here
                    </Typography>
                  </Box>
                </Paper>
              </Box>

              <Box>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    bgcolor: 'action.hover',
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Item Description
                  </Typography>
                  <Typography variant="body1">
                    {alert.itemDescription}
                  </Typography>
                </Paper>
              </Box>

              {alert.resolutionNote && (
                <Box>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      bgcolor: 'success.lighter',
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'success.light',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <CheckCircleIcon color="success" />
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        Resolution Note
                      </Typography>
                    </Box>
                    <Typography variant="body1">
                      {alert.resolutionNote}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                      {alert.returnedToOwner && (
                        <Chip
                          label="Returned to Owner"
                          color="success"
                          size="small"
                          icon={<CheckCircleIcon />}
                        />
                      )}
                      {alert.contactedScanner && (
                        <Chip
                          label="Scanner Contacted"
                          color="success"
                          size="small"
                          icon={<CheckCircleIcon />}
                        />
                      )}
                    </Box>
                  </Paper>
                </Box>
              )}
            </Box>
          </Box>
        )}

        {/* Scanner Tab */}
        {activeTab === 1 && (
          <Box>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: 'action.hover',
                borderRadius: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {alert.scannerName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Person who scanned the QR code
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneCallIcon color="primary" />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Phone Number
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.scannerPhone}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={onContactScanner}
                    startIcon={<PhoneCallIcon />}
                  >
                    Call
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationIcon color="error" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.scannerLocation}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <TimeIcon color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Scan Time
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.timeScanned.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        )}

        {/* Owner Tab */}
        {activeTab === 2 && (
          <Box>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                bgcolor: 'action.hover',
                borderRadius: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ width: 56, height: 56, bgcolor: 'success.main' }}>
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {alert.ownerName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Item Owner
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneCallIcon color="primary" />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Phone Number
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.ownerPhone}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={onContactOwner}
                    startIcon={<PhoneCallIcon />}
                  >
                    Call
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon color="secondary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.ownerEmail}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <HomeIcon color="action" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Address
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {alert.ownerAddress}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        )}

        {/* Timeline Tab */}
        {activeTab === 3 && (
          <Box>
            {alert.timeline.length === 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  py: 6,
                  gap: 2,
                }}
              >
                <TimeIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
                <Typography variant="body2" color="text.secondary">
                  No timeline events yet
                </Typography>
              </Box>
            ) : (
              <Box sx={{ position: 'relative' }}>
                {alert.timeline.map((event, index) => {
                  const isLast = index === alert.timeline.length - 1;
                  const dotColor =
                    event.action.includes('Resolved') || event.action.includes('Returned')
                      ? 'success.main'
                      : event.action.includes('Emergency') || event.action.includes('Detected')
                      ? 'error.main'
                      : 'primary.main';

                  return (
                    <Box
                      key={event.id}
                      sx={{
                        display: 'flex',
                        gap: 2,
                        position: 'relative',
                        pb: isLast ? 0 : 3,
                      }}
                    >
                      {/* Dot and Line */}
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          pt: 0.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            bgcolor: dotColor,
                            border: '2px solid',
                            borderColor: 'background.paper',
                            boxShadow: `0 0 0 2px ${dotColor}`,
                            zIndex: 1,
                          }}
                        />
                        {!isLast && (
                          <Box
                            sx={{
                              width: 2,
                              flex: 1,
                              bgcolor: 'divider',
                              minHeight: 40,
                              mt: 0.5,
                            }}
                          />
                        )}
                      </Box>

                      {/* Content */}
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2,
                          bgcolor: 'action.hover',
                          flex: 1,
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {event.action}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                          {event.timestamp.toLocaleString()} • {event.actor}
                        </Typography>
                        {event.notes && (
                          <Typography variant="body2" color="text.secondary">
                            {event.notes}
                          </Typography>
                        )}
                      </Paper>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Box>
        )}
      </DialogContent>

      <Divider />

      <DialogActions sx={{ p: 2.5, gap: 1 }}>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
        {alert.status !== 'resolved' && (
          <>
            <Button
              onClick={onContactOwner}
              variant="outlined"
              startIcon={<ContactPhoneIcon />}
            >
              Contact Owner
            </Button>
            <Button
              onClick={onResolve}
              variant="contained"
              color="success"
              startIcon={<CheckCircleIcon />}
            >
              Mark Resolved
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default QRAlertDetailsDialog;
