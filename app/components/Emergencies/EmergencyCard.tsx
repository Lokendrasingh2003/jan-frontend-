'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  IconButton,
  Button,
  Divider,
} from '@mui/material';
import {
  LocalHospital as MedicalIcon,
  DirectionsCar as AccidentIcon,
  ChildCare as ChildIcon,
  LocalFireDepartment as FireIcon,
  Warning as WarningIcon,
  Place as PlaceIcon,
  Person as PersonIcon,
  AccessTime as TimeIcon,
  Visibility as ViewIcon,
  TrendingUp as EscalateIcon,
  CheckCircle as ResolveIcon,
} from '@mui/icons-material';
import {
  Emergency,
  getEmergencyTypeLabel,
  getStatusColor,
  getPriorityColor,
  getTimeAgo,
} from '@/app/lib/emergencies';

interface EmergencyCardProps {
  emergency: Emergency;
  onView?: (emergency: Emergency) => void;
  onEscalate?: (emergency: Emergency) => void;
  onResolve?: (emergency: Emergency) => void;
}

const EmergencyCard: React.FC<EmergencyCardProps> = ({
  emergency,
  onView,
  onEscalate,
  onResolve,
}) => {
  const getTypeIcon = () => {
    const iconProps = { sx: { fontSize: 24 } };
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

  const isActive = emergency.status === 'active' || emergency.status === 'escalated';
  const canEscalate = emergency.status === 'active';
  const canResolve = emergency.status === 'active' || emergency.status === 'escalated';

  return (
    <Card
      sx={{
        height: '100%',
        border: '2px solid',
        borderColor: isActive ? 'error.main' : 'divider',
        bgcolor: isActive ? 'error.lighter' : 'background.paper',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: 4,
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardContent>
        {/* Header with Icon and ID */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              p: 1,
              borderRadius: 2,
              bgcolor: 'background.paper',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {getTypeIcon()}
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              {emergency.id}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
              {getEmergencyTypeLabel(emergency.type)}
            </Typography>
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
              <Chip
                label={emergency.status.toUpperCase()}
                color={getStatusColor(emergency.status)}
                size="small"
                sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }}
              />
              <Chip
                label={emergency.priority.toUpperCase()}
                color={getPriorityColor(emergency.priority)}
                size="small"
                variant="outlined"
                sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }}
              />
            </Box>
          </Box>
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {emergency.description}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* Location */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
          <PlaceIcon sx={{ fontSize: 18, color: 'text.secondary', mt: 0.3 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Location
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {emergency.location.address}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {emergency.location.district}
            </Typography>
          </Box>
        </Box>

        {/* Reporter */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
          <PersonIcon sx={{ fontSize: 18, color: 'text.secondary', mt: 0.3 }} />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Reporter
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {emergency.reporter.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {emergency.reporter.relationship}
            </Typography>
          </Box>
        </Box>

        {/* Time */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <TimeIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
              Reported
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {getTimeAgo(emergency.timeReported)}
            </Typography>
          </Box>
        </Box>

        {/* Assigned Services Count */}
        {emergency.assignedServices.length > 0 && (
          <Box
            sx={{
              mb: 2,
              p: 1,
              bgcolor: 'action.hover',
              borderRadius: 1,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 600 }}>
              Assigned Services
            </Typography>
            <Chip
              label={emergency.assignedServices.length}
              size="small"
              color="primary"
              sx={{ height: 18, fontSize: '0.65rem' }}
            />
          </Box>
        )}

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            fullWidth
            variant="contained"
            size="small"
            startIcon={<ViewIcon />}
            onClick={() => onView?.(emergency)}
            sx={{ flex: 1 }}
          >
            View Details
          </Button>
          {canEscalate && (
            <IconButton
              size="small"
              color="warning"
              onClick={() => onEscalate?.(emergency)}
              sx={{
                border: '1px solid',
                borderColor: 'warning.main',
                '&:hover': {
                  bgcolor: 'warning.lighter',
                },
              }}
            >
              <EscalateIcon fontSize="small" />
            </IconButton>
          )}
          {canResolve && (
            <IconButton
              size="small"
              color="success"
              onClick={() => onResolve?.(emergency)}
              sx={{
                border: '1px solid',
                borderColor: 'success.main',
                '&:hover': {
                  bgcolor: 'success.lighter',
                },
              }}
            >
              <ResolveIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default EmergencyCard;
