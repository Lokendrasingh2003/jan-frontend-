'use client';

import React, { useState } from 'react';
import { Box, Typography, Chip } from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridActionsCellItem,
} from '@mui/x-data-grid';
import {
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Business as BusinessIcon,
} from '@mui/icons-material';

/* ---------------- TYPES ---------------- */

type PartnerStatus = 'Pending' | 'Approved' | 'Rejected';

interface PartnerRow {
  id: string;
  partnerName: string;
  partnerType: string;
  state: string;
  district: string;
  contactPerson: string;
  contactNumber: string;
  revenue: number;
  status: PartnerStatus;
  requestedAt: string;
}

/* ---------------- MOCK DATA ---------------- */

const initialPartners: PartnerRow[] = [
  {
    id: 'P001',
    partnerName: 'LifeCare Hospital',
    partnerType: 'Hospital',
    state: 'Delhi',
    district: 'South Delhi',
    contactPerson: 'Dr. Amit Verma',
    contactNumber: '9876543210',
    revenue: 125000,
    status: 'Pending',
    requestedAt: '2026-02-03',
  },
  {
    id: 'P002',
    partnerName: 'QuickAid Ambulance',
    partnerType: 'Ambulance Service',
    state: 'Maharashtra',
    district: 'Mumbai',
    contactPerson: 'Rohit Sharma',
    contactNumber: '9123456789',
    revenue: 98000,
    status: 'Approved',
    requestedAt: '2026-02-02',
  },
  {
    id: 'P003',
    partnerName: 'SafeBlood Bank',
    partnerType: 'Blood Bank',
    state: 'Maharashtra',
    district: 'Pune',
    contactPerson: 'Neha Gupta',
    contactNumber: '9988776655',
    revenue: 45000,
    status: 'Rejected',
    requestedAt: '2026-02-01',
  },
];

/* ---------------- HELPERS ---------------- */

const getStatusChip = (status: PartnerStatus) => {
  switch (status) {
    case 'Approved':
      return <Chip label="Approved" color="success" size="small" />;
    case 'Rejected':
      return <Chip label="Rejected" color="error" size="small" />;
    default:
      return <Chip label="Pending" color="warning" size="small" />;
  }
};

/* ---------------- COMPONENT ---------------- */

export default function PartnersPage() {
  const [partners, setPartners] = useState<PartnerRow[]>(initialPartners);

  const updateStatus = (id: string, status: PartnerStatus) => {
    setPartners((prev) =>
      prev.map((partner) =>
        partner.id === id ? { ...partner, status } : partner
      )
    );
  };

  const columns: GridColDef[] = [
    { field: 'partnerName', headerName: 'Partner Name', width: 220 },
    { field: 'partnerType', headerName: 'Type', width: 170 },
    { field: 'state', headerName: 'State', width: 150 },
    { field: 'district', headerName: 'District', width: 160 },
    { field: 'contactPerson', headerName: 'Contact Person', width: 180 },
    { field: 'contactNumber', headerName: 'Contact No.', width: 160 },
    {
      field: 'revenue',
      headerName: 'Revenue (₹)',
      width: 150,
      renderCell: (params) => `₹ ${params.value.toLocaleString()}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      align: 'center',
      headerAlign: 'center',
      renderCell: (params) => getStatusChip(params.value),
    },
    { field: 'requestedAt', headerName: 'Requested On', width: 150 },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 160,
      getActions: (params) => {
        const { id } = params.row;

        return [
          <GridActionsCellItem
            key="approve"
            icon={<ApproveIcon color="success" />}
            label="Approve"
            onClick={() => updateStatus(id, 'Approved')}
          />,
          <GridActionsCellItem
            key="reject"
            icon={<RejectIcon color="error" />}
            label="Reject"
            onClick={() => updateStatus(id, 'Rejected')}
          />,
        ];
      },
    },
  ];

  return (
    <Box>
      {/* ---------- PAGE HEADER ---------- */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            backgroundColor: '#F5F3FF',
            p: 2,
            borderRadius: '12px',
          }}
        >
          <BusinessIcon sx={{ fontSize: 40, color: '#001F5C' }} />
        </Box>

        <Box>
          <Typography variant="h4" fontWeight={700} color="#001F5C">
            Partner Management
          </Typography>
          <Typography variant="body2" color="#6B7280">
            State & District partner onboarding with revenue tracking
          </Typography>
        </Box>
      </Box>

      {/* ---------- TABLE ---------- */}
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
            rows={partners}
            columns={columns}
            autoHeight
            pageSizeOptions={[5, 10]}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 10, page: 0 },
              },
            }}
            disableRowSelectionOnClick
            sx={{
              border: 'none',
              '& .MuiDataGrid-columnHeader': {
                backgroundColor: '#F9FAFB',
                fontWeight: 700,
              },
              '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #E5E7EB',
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
