'use client';

import React from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  useTheme,
  alpha,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import {
  ArrowForward as ArrowForwardIcon,
  AccessTime as AccessTimeIcon,
} from '@mui/icons-material';
import { DashboardCard, CustomChip } from '@/app/components/UI';
import type { Emergency } from '@/app/types';

interface RecentEmergenciesProps {
  emergencies: Emergency[];
}

export default function RecentEmergencies({ emergencies }: RecentEmergenciesProps) {
  const theme = useTheme();
  const router = useRouter();

  const formatTime = (date: Date) => {
    const now = new Date();
    const emergencyDate = typeof date === 'string' ? new Date(date) : date;
    const diff = Math.floor((now.getTime() - emergencyDate.getTime()) / 1000 / 60); // minutes

    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  const getStatusChip = (status: string) => {
    const statusMap: Record<string, 'active' | 'resolved' | 'pending' | 'critical'> = {
      active: 'active',
      in_progress: 'pending',
      resolved: 'resolved',
      critical: 'critical',
    };
    return <CustomChip status={statusMap[status] || 'active'} size="small" />;
  };

  const getTypeDisplay = (type: string) => {
    const typeMap: Record<string, string> = {
      medical: 'Medical',
      fire: 'Fire',
      accident: 'Accident',
      child_alert: 'Child Alert',
      wrong_parking: 'Wrong Parking',
      other: 'Other',
    };
    return typeMap[type] || type;
  };

  return (
    <DashboardCard
      title="Recent Emergencies"
      subtitle={`Last updated: ${new Date().toLocaleTimeString()}`}
      actions={[
        {
          label: 'View All',
          onClick: () => router.push('/emergencies'),
        },
        {
          label: 'Export',
          onClick: () => console.log('Export emergencies'),
        },
      ]}
    >
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Type</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, display: { xs: 'none', md: 'table-cell' } }}>
                Time
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {emergencies.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    No recent emergencies
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              emergencies.map((emergency) => (
                <TableRow
                  key={emergency.id}
                  hover
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                    },
                  }}
                  onClick={() => router.push(`/emergencies/${emergency.id}`)}
                >
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {getTypeDisplay(emergency.type)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        maxWidth: 200,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {emergency.location}
                    </Typography>
                  </TableCell>
                  <TableCell>{getStatusChip(emergency.status)}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <AccessTimeIcon fontSize="small" color="action" />
                      <Typography variant="caption" color="text.secondary">
                        {formatTime(emergency.createdAt)}
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* View All Button */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
        <Button
          variant="outlined"
          endIcon={<ArrowForwardIcon />}
          onClick={() => router.push('/emergencies')}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
          }}
        >
          View All Emergencies
        </Button>
      </Box>
    </DashboardCard>
  );
}
