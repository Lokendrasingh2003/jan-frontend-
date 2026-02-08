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
  Tabs,
  Tab,
  Chip,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Paper,
} from '@mui/material';
import {
  Close as CloseIcon,
  Info as InfoIcon,
  Place as PlaceIcon,
  Person as PersonIcon,
  People as PeopleIcon,
  LocalHospital as ServicesIcon,
  Timeline as TimelineIcon,
  Phone as PhoneIcon,
  LocalHospital as MedicalIcon,
  DirectionsCar as AccidentIcon,
  ChildCare as ChildIcon,
  LocalFireDepartment as FireIcon,
  Warning as WarningIcon,
  LocalPolice as PoliceIcon,
  VolunteerActivism as VolunteerIcon,
  TrendingUp as EscalateIcon,
  CheckCircle as ResolveIcon,
  Assignment as AssignIcon,
} from '@mui/icons-material';
import {
  Emergency,
  getEmergencyTypeLabel,
  getStatusColor,
  getPriorityColor,
  formatResponseTime,
  getTimeAgo,
} from '@/app/lib/emergencies';

interface EmergencyDetailsDialogProps {
  open: boolean;
  emergency: Emergency | null;
  onClose: () => void;
  onEscalate?: (emergency: Emergency) => void;
  onResolve?: (emergency: Emergency) => void;
  onAssign?: (emergency: Emergency) => void;
}

const EmergencyDetailsDialog: React.FC<EmergencyDetailsDialogProps> = ({
  open,
  emergency,
  onClose,
  onEscalate,
  onResolve,
  onAssign,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!emergency) return null;

  const getTypeIcon = () => {
    const iconProps = { sx: { fontSize: 32 } };
    switch (emergency.type) {
      case 'medical':
        return <MedicalIcon {...iconProps} color="error" />;
      case 'accident':
        return <AccidentIcon {...iconProps} color="warning" />;
      case 'child_alert':
        return <ChildIcon {...iconProps} color="secondary" />;
      case 'fire':
        return <FireIcon {...iconProps} color="error" />;
      default:
        return <WarningIcon {...iconProps} color="warning" />;
    }
  };

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'ambulance':
        return <MedicalIcon color="error" />;
      case 'police':
        return <PoliceIcon color="primary" />;
      case 'fire':
        return <FireIcon color="error" />;
      case 'volunteer':
        return <VolunteerIcon color="secondary" />;
      default:
        return <ServicesIcon />;
    }
  };

  const getServiceStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'on_scene':
        return 'info';
      case 'en_route':
        return 'warning';
      default:
        return 'default';
    }
  };

  const canEscalate = emergency.status === 'active';
  const canResolve = emergency.status === 'active' || emergency.status === 'escalated';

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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'action.hover',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {getTypeIcon()}
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                {emergency.id}
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5 }}>
                {getEmergencyTypeLabel(emergency.type)}
              </Typography>
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                <Chip
                  label={emergency.status.toUpperCase()}
                  color={getStatusColor(emergency.status)}
                  size="small"
                  sx={{ fontSize: '0.7rem', fontWeight: 600 }}
                />
                <Chip
                  label={emergency.priority.toUpperCase()}
                  color={getPriorityColor(emergency.priority)}
                  size="small"
                  variant="outlined"
                  sx={{ fontSize: '0.7rem', fontWeight: 600 }}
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

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={activeTab} onChange={(_, val) => setActiveTab(val)} variant="scrollable">
          <Tab icon={<InfoIcon />} label="Overview" iconPosition="start" />
          <Tab icon={<PlaceIcon />} label="Location" iconPosition="start" />
          <Tab icon={<PersonIcon />} label="Reporter" iconPosition="start" />
          <Tab icon={<PeopleIcon />} label="Contacts" iconPosition="start" />
          <Tab icon={<ServicesIcon />} label="Services" iconPosition="start" />
          <Tab icon={<TimelineIcon />} label="Timeline" iconPosition="start" />
        </Tabs>
      </Box>

      <DialogContent sx={{ p: 3 }}>
        {/* Overview Tab */}
        {activeTab === 0 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Emergency Information
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="caption" color="text.secondary">
                Description
              </Typography>
              <Typography variant="body1" sx={{ mt: 0.5 }}>
                {emergency.description}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 2,
                mb: 3,
              }}
            >
              <Paper sx={{ p: 2 }} variant="outlined">
                <Typography variant="caption" color="text.secondary">
                  Time Reported
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {getTimeAgo(emergency.timeReported)}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {emergency.timeReported.toLocaleString()}
                </Typography>
              </Paper>

              <Paper sx={{ p: 2 }} variant="outlined">
                <Typography variant="caption" color="text.secondary">
                  Response Time
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {formatResponseTime(emergency.responseTime)}
                </Typography>
              </Paper>
            </Box>

            {emergency.escalationReason && (
              <Paper
                sx={{
                  p: 2,
                  bgcolor: 'warning.lighter',
                  border: '1px solid',
                  borderColor: 'warning.main',
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Escalation Reason
                </Typography>
                <Typography variant="body2">{emergency.escalationReason}</Typography>
              </Paper>
            )}
          </Box>
        )}

        {/* Location Tab */}
        {activeTab === 1 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Location Details
            </Typography>
            
            <Paper sx={{ p: 3, mb: 2 }} variant="outlined">
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                <PlaceIcon color="error" sx={{ fontSize: 32 }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {emergency.location.address}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {emergency.location.district}
                  </Typography>
                </Box>
              </Box>

              {emergency.location.coordinates && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Coordinates
                  </Typography>
                  <Typography variant="body2">
                    Lat: {emergency.location.coordinates.lat}, Lng:{' '}
                    {emergency.location.coordinates.lng}
                  </Typography>
                </Box>
              )}
            </Paper>

            {/* Map Placeholder */}
            <Box
              sx={{
                height: 300,
                bgcolor: 'action.hover',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px dashed',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Map Integration Coming Soon
              </Typography>
            </Box>
          </Box>
        )}

        {/* Reporter Tab */}
        {activeTab === 2 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Reporter Information
            </Typography>
            
            <Paper sx={{ p: 3 }} variant="outlined">
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {emergency.reporter.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {emergency.reporter.relationship}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon color="primary" />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Contact Number
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {emergency.reporter.phone}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Box>
        )}

        {/* Contacts Tab */}
        {activeTab === 3 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Family & Emergency Contacts
            </Typography>
            
            {emergency.familyContacts.length > 0 ? (
              <List>
                {emergency.familyContacts.map((contact, index) => (
                  <React.Fragment key={contact.id}>
                    <ListItem
                      sx={{
                        py: 2,
                        px: 2,
                        bgcolor: contact.isPrimary ? 'primary.lighter' : 'transparent',
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <ListItemIcon>
                        <Avatar
                          sx={{
                            bgcolor: contact.isPrimary ? 'primary.main' : 'action.selected',
                          }}
                        >
                          <PersonIcon />
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {contact.name}
                            </Typography>
                            {contact.isPrimary && (
                              <Chip
                                label="Primary"
                                size="small"
                                color="primary"
                                sx={{ height: 20, fontSize: '0.65rem' }}
                              />
                            )}
                          </Box>
                        }
                        secondary={
                          <>
                            <Typography variant="body2" color="text.secondary">
                              {contact.relationship}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 500, color: 'primary.main' }}
                            >
                              {contact.phone}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                    {index < emergency.familyContacts.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            ) : (
              <Paper
                sx={{
                  p: 4,
                  textAlign: 'center',
                  bgcolor: 'action.hover',
                }}
                variant="outlined"
              >
                <PeopleIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  No family contacts available
                </Typography>
              </Paper>
            )}
          </Box>
        )}

        {/* Services Tab */}
        {activeTab === 4 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Assigned Services
            </Typography>
            
            {emergency.assignedServices.length > 0 ? (
              <List>
                {emergency.assignedServices.map((service) => (
                  <React.Fragment key={service.id}>
                    <ListItem
                      sx={{
                        py: 2,
                        px: 2,
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        border: '1px solid',
                        borderColor: 'divider',
                        mb: 2,
                      }}
                    >
                      <ListItemIcon>{getServiceIcon(service.type)}</ListItemIcon>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                              {service.name}
                            </Typography>
                            <Chip
                              label={service.status.replace('_', ' ').toUpperCase()}
                              size="small"
                              color={getServiceStatusColor(service.status) as 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'}
                              sx={{ height: 20, fontSize: '0.65rem' }}
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {service.type.charAt(0).toUpperCase() + service.type.slice(1)} •{' '}
                              {service.contactNumber}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Assigned {getTimeAgo(service.assignedAt)}
                              {service.eta && ` • ETA: ${service.eta}`}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            ) : (
              <Paper
                sx={{
                  p: 4,
                  textAlign: 'center',
                  bgcolor: 'action.hover',
                }}
                variant="outlined"
              >
                <ServicesIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  No services assigned yet
                </Typography>
              </Paper>
            )}
          </Box>
        )}

        {/* Timeline Tab */}
        {activeTab === 5 && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Action Timeline
            </Typography>
            
            <Box sx={{ position: 'relative' }}>
              {emergency.timeline.map((entry, idx) => {
                const isLast = idx === emergency.timeline.length - 1;
                const isFirst = idx === 0;
                
                return (
                  <Box
                    key={entry.id}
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
                          bgcolor: isFirst ? 'primary.main' : 'grey.400',
                          border: '2px solid',
                          borderColor: 'background.paper',
                          boxShadow: isFirst ? `0 0 0 2px primary.main` : 'none',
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
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ mb: 0.5 }}>
                        <Typography variant="caption" color="text.secondary">
                          {entry.timestamp.toLocaleTimeString()}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                          {entry.timestamp.toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Paper sx={{ p: 2 }} variant="outlined">
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {entry.action}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          By {entry.performer}
                        </Typography>
                        {entry.notes && (
                          <Typography variant="body2" sx={{ mt: 1 }} color="text.secondary">
                            {entry.notes}
                          </Typography>
                        )}
                      </Paper>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </DialogContent>

      <Divider />

      <DialogActions sx={{ px: 3, py: 2, justifyContent: 'space-between' }}>
        <Button onClick={onClose}>Close</Button>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {onAssign && (
            <Button
              variant="outlined"
              startIcon={<AssignIcon />}
              onClick={() => onAssign(emergency)}
            >
              Assign Service
            </Button>
          )}
          {canEscalate && onEscalate && (
            <Button
              variant="outlined"
              color="warning"
              startIcon={<EscalateIcon />}
              onClick={() => onEscalate(emergency)}
            >
              Escalate
            </Button>
          )}
          {canResolve && onResolve && (
            <Button
              variant="contained"
              color="success"
              startIcon={<ResolveIcon />}
              onClick={() => onResolve(emergency)}
            >
              Mark Resolved
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default EmergencyDetailsDialog;
