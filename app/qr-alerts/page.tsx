'use client';

import React from 'react';
import {
  Box,
  Typography,
  Chip,
} from '@mui/material';
import {
  DataGrid,
  GridColDef,
} from '@mui/x-data-grid';
import {
  QrCode2 as QrIcon,
  LocalHospital,
  DirectionsCar,
  Pets,
  PhoneIphone,
  Laptop,
  Key,
  ChildCare,
  WarningAmber,
} from '@mui/icons-material';

/* ---------------- TYPES ---------------- */

type IncidentStatus = 'New' | 'In Progress' | 'Resolved';

interface QRAlertRow {
  id: string;
  incidentType: string;
  scannerSource: string;
  userName: string;
  userContact: string;
  familyContact: string;
  assignedService: string;
  status: IncidentStatus;
  createdAt: string;
}

/* ---------------- MOCK DATA ---------------- */

const qrAlerts: QRAlertRow[] = [
  {
    id: 'QR001',
    incidentType: 'Medical Alert',
    scannerSource: 'QR Scan – Delhi Metro',
    userName: 'Rahul Verma',
    userContact: '9876543210',
    familyContact: '9811122233',
    assignedService: 'Ambulance – Apollo',
    status: 'In Progress',
    createdAt: '2026-02-04 10:12 AM',
  },
  {
    id: 'QR002',
    incidentType: 'Child Alert',
    scannerSource: 'Public Park – Jaipur',
    userName: 'Aarav Sharma',
    userContact: '—',
    familyContact: '9998877665',
    assignedService: 'Police + Volunteer',
    status: 'New',
    createdAt: '2026-02-04 09:40 AM',
  },
  {
    id: 'QR003',
    incidentType: 'Highway / NHAI Alert',
    scannerSource: 'NH-48 Toll Booth',
    userName: 'Vikas Singh',
    userContact: '9123456789',
    familyContact: '9877001122',
    assignedService: 'Highway Patrol',
    status: 'Resolved',
    createdAt: '2026-02-03 08:20 PM',
  },
  {
    id: 'QR004',
    incidentType: 'Mobile Alert',
    scannerSource: 'Railway Station – Pune',
    userName: 'Neha Gupta',
    userContact: '9988776655',
    familyContact: '9977553311',
    assignedService: 'Volunteer Assigned',
    status: 'In Progress',
    createdAt: '2026-02-03 06:10 PM',
  },
];

/* ---------------- HELPERS ---------------- */

const getStatusChip = (status: IncidentStatus) => {
  switch (status) {
    case 'Resolved':
      return <Chip label="Resolved" color="success" size="small" />;
    case 'In Progress':
      return <Chip label="In Progress" color="warning" size="small" />;
    default:
      return <Chip label="New" color="error" size="small" />;
  }
};

const getIncidentIcon = (type: string) => {
  if (type.includes('Medical')) return <LocalHospital fontSize="small" />;
  if (type.includes('Accident') || type.includes('Highway'))
    return <DirectionsCar fontSize="small" />;
  if (type.includes('Dog')) return <Pets fontSize="small" />;
  if (type.includes('Mobile')) return <PhoneIphone fontSize="small" />;
  if (type.includes('Laptop')) return <Laptop fontSize="small" />;
  if (type.includes('Key')) return <Key fontSize="small" />;
  if (type.includes('Child')) return <ChildCare fontSize="small" />;
  return <WarningAmber fontSize="small" />;
};

/* ---------------- COMPONENT ---------------- */

export default function QRAlertsPage() {
  const columns: GridColDef[] = [
    {
      field: 'incidentType',
      headerName: 'Incident Type',
      width: 220,
      renderCell: (params) => (
        <Box display="flex" alignItems="center" gap={1}>
          {getIncidentIcon(params.value)}
          <Typography fontSize="14px" fontWeight={600}>
            {params.value}
          </Typography>
        </Box>
      ),
    },
    { field: 'scannerSource', headerName: 'Alert Origin', width: 220 },
    { field: 'userName', headerName: 'User', width: 160 },
    { field: 'userContact', headerName: 'User Contact', width: 150 },
    { field: 'familyContact', headerName: 'Family Contact', width: 160 },
    { field: 'assignedService', headerName: 'Assigned Service', width: 200 },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => getStatusChip(params.value),
    },
    { field: 'createdAt', headerName: 'Reported At', width: 180 },
  ];

  return (
    <Box>
      {/* HEADER */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            backgroundColor: '#F5F3FF',
            p: 2,
            borderRadius: '12px',
          }}
        >
          <QrIcon sx={{ fontSize: 40, color: '#001F5C' }} />
        </Box>

        <Box>
          <Typography variant="h4" fontWeight={700} color="#001F5C">
            QR Scan Alerts
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Live incidents triggered via QR code scans
          </Typography>
        </Box>
      </Box>

      {/* TABLE */}
      <Box
        sx={{
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          border: '1px solid #E5E7EB',
          overflowX: 'auto',
        }}
      >
        <Box sx={{ minWidth: 1400 }}>
          <DataGrid
            rows={qrAlerts}
            columns={columns}
            autoHeight
            pageSizeOptions={[5, 10]}
            initialState={{
              pagination: { paginationModel: { pageSize: 10, page: 0 } },
            }}
            disableRowSelectionOnClick
            sx={{
              border: 'none',
              '& .MuiDataGrid-columnHeader': {
                backgroundColor: '#F9FAFB',
                fontWeight: 700,
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#F3F4F6',
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
