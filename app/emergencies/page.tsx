'use client';

import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridActionsCellItem,
} from '@mui/x-data-grid';
import { Phone as CallIcon } from '@mui/icons-material';

interface EmergencyRow {
  id: string;
  incidentType: string;
  location: string;
  status: 'Active' | 'In Progress' | 'Resolved' | 'Pending';

  ambulance: string;
  hospitalName: string;
  thana: string;

  volunteerName: string;
  volunteerNumber: string;

  createdAt: string;
}

const mockData: EmergencyRow[] = [
  {
    id: 'EM001',
    incidentType: 'Medical Emergency',
    location: 'Delhi, Sector 5',
    status: 'Active',
    ambulance: 'Ambulance 108',
    hospitalName: 'AIIMS Delhi',
    thana: 'Sector 5 Police Station',
    volunteerName: 'Raj Kumar',
    volunteerNumber: '9876543210',
    createdAt: '2026-02-03 10:30 AM',
  },
  {
    id: 'EM002',
    incidentType: 'Accident',
    location: 'Mumbai, Central',
    status: 'In Progress',
    ambulance: 'Private Ambulance',
    hospitalName: 'JJ Hospital',
    thana: 'Central Police Station',
    volunteerName: 'Priya Singh',
    volunteerNumber: '9123456780',
    createdAt: '2026-02-03 09:15 AM',
  },
  {
    id: 'EM003',
    incidentType: 'Fire',
    location: 'Bangalore, Tech Park',
    status: 'Resolved',
    ambulance: '-',
    hospitalName: 'Victoria Hospital',
    thana: 'Whitefield Police Station',
    volunteerName: 'Amit Patel',
    volunteerNumber: '9988776655',
    createdAt: '2026-02-02 08:45 PM',
  },
];

const getStatusColor = (
  status: 'Active' | 'In Progress' | 'Resolved' | 'Pending'
) => {
  switch (status) {
    case 'Active':
      return { background: '#FEE2E2', text: '#DC2626' };
    case 'In Progress':
      return { background: '#FEF3C7', text: '#D97706' };
    case 'Resolved':
      return { background: '#DCFCE7', text: '#16A34A' };
    case 'Pending':
      return { background: '#EDE9FE', text: '#7C3AED' };
    default:
      return { background: '#F3F4F6', text: '#6B7280' };
  }
};

export default function EmergenciesPage() {
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'incidentType', headerName: 'Incident Type', width: 180 },
    { field: 'location', headerName: 'Location', width: 200 },

    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => {
        const colors = getStatusColor(params.value);
        return (
          <Chip
            label={params.value}
            sx={{
              backgroundColor: colors.background,
              color: colors.text,
              fontWeight: 600,
              fontSize: '12px',
            }}
          />
        );
      },
    },

    { field: 'ambulance', headerName: 'Ambulance', width: 160 },
    { field: 'hospitalName', headerName: 'Hospital', width: 200 },
    { field: 'thana', headerName: 'Thana', width: 220 },

    { field: 'volunteerName', headerName: 'Volunteer', width: 160 },
    { field: 'volunteerNumber', headerName: 'Volunteer No.', width: 150 },

    { field: 'createdAt', headerName: 'Created At', width: 180 },

    {
      field: 'actions',
      type: 'actions',
      headerName: 'Call',
      width: 90,
      getActions: (params) => [
        <GridActionsCellItem
          key="call"
          icon={<CallIcon sx={{ color: '#E67E22' }} />}
          label="Call Volunteer"
          onClick={() =>
            console.log('Calling Volunteer:', params.row.volunteerNumber)
          }
        />,
      ],
    },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color="#001F5C">
          Emergency Monitoring
        </Typography>
        <Typography variant="body2" color="#6B7280">
          Real-time emergency incidents and response coordination
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          border: '1px solid #E5E7EB',
          overflow: 'hidden',
        }}
      >
        <DataGrid
          rows={mockData}
          columns={columns}
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10, page: 0 } },
          }}
          disableRowSelectionOnClick
        />
      </Box>
    </Box>
  );
}
