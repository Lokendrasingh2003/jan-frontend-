'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Chip,
  Button,
  TextField,
  MenuItem,
} from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridActionsCellItem,
} from '@mui/x-data-grid';
import {
  Payment as PaymentIcon,
  CheckCircle,
  Cancel,
  Replay,
  Download,
} from '@mui/icons-material';

/* ---------------- TYPES ---------------- */

type TransactionType = 'Wallet' | 'Product' | 'Insurance';
type TransactionStatus = 'Completed' | 'Pending' | 'Rejected';

type PartnerLevel = 'District' | 'State';

interface TransactionRow {
  id: string;
  date: string;
  type: TransactionType;
  user: string;
  partner: string;
  district: string;
  partnerLevel: PartnerLevel;
  amount: number;
  commission: number;
  status: TransactionStatus;
}

/* ---------------- MOCK DATA ---------------- */

const initialTransactions: TransactionRow[] = [
  {
    id: 'TXN001',
    date: '2026-02-01',
    type: 'Wallet',
    user: 'Amit Kumar',
    partner: 'LifeCare Hospital',
    district: 'Delhi',
    partnerLevel: 'District',
    amount: 5000,
    commission: 250,
    status: 'Completed',
  },
  {
    id: 'TXN002',
    date: '2026-02-02',
    type: 'Insurance',
    user: 'Neha Singh',
    partner: 'SecureLife',
    district: 'Mumbai',
    partnerLevel: 'State',
    amount: 12000,
    commission: 360,
    status: 'Pending',
  },
  {
    id: 'TXN003',
    date: '2026-02-03',
    type: 'Product',
    user: 'Rohit Sharma',
    partner: 'MediStore',
    district: 'Pune',
    partnerLevel: 'District',
    amount: 3000,
    commission: 150,
    status: 'Rejected',
  },
];

/* ---------------- HELPERS ---------------- */

const getStatusChip = (status: TransactionStatus) => {
  if (status === 'Completed') return <Chip label="Completed" color="success" size="small" />;
  if (status === 'Rejected') return <Chip label="Rejected" color="error" size="small" />;
  return <Chip label="Pending" color="warning" size="small" />;
};

const calculateCommission = (amount: number, level: PartnerLevel) =>
  level === 'District' ? amount * 0.05 : amount * 0.03;

/* ---------------- COMPONENT ---------------- */

export default function PaymentsPage() {
  const [rows, setRows] = useState<TransactionRow[]>(initialTransactions);
  const [filterType, setFilterType] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('');

  const updateStatus = (id: string, status: TransactionStatus) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status } : row
      )
    );
  };

  const exportCSV = () => {
    const csv = [
      Object.keys(rows[0]).join(','),
      ...rows.map((r) => Object.values(r).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
  };

  const filteredRows = rows.filter(
    (r) =>
      (!filterType || r.type === filterType) &&
      (!filterDistrict || r.district === filterDistrict)
  );

  const columns: GridColDef[] = [
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'type', headerName: 'Type', width: 120 },
    { field: 'user', headerName: 'User', width: 160 },
    { field: 'partner', headerName: 'Partner', width: 200 },
    { field: 'district', headerName: 'District', width: 140 },
    {
      field: 'amount',
      headerName: 'Amount (₹)',
      width: 130,
      renderCell: (p) => `₹ ${p.value.toLocaleString()}`,
    },
    {
      field: 'commission',
      headerName: 'Commission (₹)',
      width: 150,
      renderCell: (p) => `₹ ${p.value.toLocaleString()}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (p) => getStatusChip(p.value),
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 160,
      getActions: (params) => [
        <GridActionsCellItem
          key="approve"
          icon={<CheckCircle color="success" />}
          label="Approve"
          onClick={() => updateStatus(params.row.id, 'Completed')}
        />,
        <GridActionsCellItem
          key="reject"
          icon={<Cancel color="error" />}
          label="Reject"
          onClick={() => updateStatus(params.row.id, 'Rejected')}
        />,
        <GridActionsCellItem
          key="refund"
          icon={<Replay color="warning" />}
          label="Refund"
          onClick={() => alert('Refund initiated')}
        />,
      ],
    },
  ];

  return (
    <Box>
      {/* ---------- HEADER ---------- */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <PaymentIcon sx={{ fontSize: 40, color: '#001F5C' }} />
        <Box>
          <Typography variant="h4" fontWeight={700} color="#001F5C">
            Transactions & Payments
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Wallet, product & insurance transaction management
          </Typography>
        </Box>
      </Box>

      {/* ---------- FILTERS ---------- */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          select
          label="Transaction Type"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          sx={{ width: 200 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Wallet">Wallet</MenuItem>
          <MenuItem value="Product">Product</MenuItem>
          <MenuItem value="Insurance">Insurance</MenuItem>
        </TextField>

        <TextField
          label="District"
          value={filterDistrict}
          onChange={(e) => setFilterDistrict(e.target.value)}
          sx={{ width: 200 }}
        />

        <Button
          variant="outlined"
          startIcon={<Download />}
          onClick={exportCSV}
        >
          Export CSV
        </Button>

        <Button variant="outlined" disabled>
          Export PDF
        </Button>
      </Box>

      {/* ---------- TABLE ---------- */}
      <Box sx={{ border: '1px solid #E5E7EB', borderRadius: 2 }}>
        <DataGrid
          rows={filteredRows}
          columns={columns}
          autoHeight
          pageSizeOptions={[5, 10]}
          disableRowSelectionOnClick
          sx={{
            border: 'none',
            '& .MuiDataGrid-columnHeader': {
              backgroundColor: '#F9FAFB',
              fontWeight: 700,
            },
          }}
        />
      </Box>
    </Box>
  );
}
