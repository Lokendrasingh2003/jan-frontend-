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
  Person as PersonIcon,
  Business as BusinessIcon,
  MoreVert as MoreVertIcon,
  AccessTime as AccessTimeIcon,
  Assignment as AssignmentIcon,
} from '@mui/icons-material';
import type { GrievanceTicket } from '@/app/types';

interface GrievanceCardProps {
  grievance: GrievanceTicket;
  onView: (grievance: GrievanceTicket) => void;
  onAssign?: (grievanceId: string) => void;
  onStatusChange?: (grievanceId: string) => void;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical':
      return '#D32F2F';
    case 'high':
      return '#F57C00';
    case 'medium':
      return '#FFA000';
    case 'low':
      return '#388E3C';
    default:
      return '#757575';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'new':
      return '#1976D2';
    case 'in_progress':
      return '#F57C00';
    case 'resolved':
      return '#388E3C';
    case 'closed':
      return '#757575';
    default:
      return '#757575';
  }
};

const getCategoryLabel = (category: string) => {
  return category.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function GrievanceCard({
  grievance,
  onView,
  onAssign,
  onStatusChange,
}: GrievanceCardProps) {
  return (
    <Card
      sx={{
        borderLeft: `4px solid ${getPriorityColor(grievance.priority)}`,
        '&:hover': {
          boxShadow: 3,
        },
      }}
    >
      <CardContent>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                {grievance.ticketId}
              </Typography>
              <Chip
                label={grievance.priority.toUpperCase()}
                size="small"
                sx={{
                  backgroundColor: getPriorityColor(grievance.priority),
                  color: 'white',
                  fontWeight: 600,
                  height: 20,
                  fontSize: '0.65rem',
                }}
              />
            </Box>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
              {grievance.subject}
            </Typography>
          </Box>
          <IconButton size="small">
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Category & Status */}
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <Chip label={getCategoryLabel(grievance.category)} size="small" variant="outlined" />
          <Chip
            label={grievance.status.replace('_', ' ').toUpperCase()}
            size="small"
            sx={{
              backgroundColor: getStatusColor(grievance.status),
              color: 'white',
            }}
          />
        </Box>

        {/* Submitter Info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          {grievance.submitter.type === 'user' ? (
            <PersonIcon fontSize="small" color="action" />
          ) : (
            <BusinessIcon fontSize="small" color="action" />
          )}
          <Typography variant="body2" color="text.secondary">
            {grievance.submitter.name}
          </Typography>
          <Chip
            label={grievance.submitter.type.toUpperCase()}
            size="small"
            sx={{ height: 18, fontSize: '0.65rem' }}
          />
        </Box>

        {/* Assigned To or Unassigned */}
        {grievance.assignedTo ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <AssignmentIcon fontSize="small" color="action" />
            <Typography variant="caption" color="text.secondary">
              Assigned to: <strong>{grievance.assignedTo.name}</strong>
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              p: 1,
              borderRadius: 1,
              bgcolor: '#FFF3E0',
              mb: 1.5,
            }}
          >
            <Typography variant="caption" color="warning.main" fontWeight={600}>
              ⚠️ Unassigned
            </Typography>
          </Box>
        )}

        {/* Time Info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <AccessTimeIcon fontSize="small" color="action" />
          <Typography variant="caption" color="text.secondary">
            Created {grievance.createdAt.toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </Typography>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Actions */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            size="small"
            variant="contained"
            onClick={() => onView(grievance)}
            sx={{ textTransform: 'none', flex: 1 }}
          >
            View Details
          </Button>
          {!grievance.assignedTo && onAssign && (
            <Button
              size="small"
              variant="outlined"
              onClick={() => onAssign(grievance.id)}
              sx={{ textTransform: 'none' }}
            >
              Assign
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
