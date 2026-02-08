'use client';

import React, { useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  MenuItem,
  Paper,
  Chip,
  IconButton,
  Tabs,
  Tab,
  Card,
  CardContent,
  Checkbox,
} from '@mui/material';
import { DataGrid, GridColDef, GridActionsCellItem, GridRowParams, GridRowSelectionModel } from '@mui/x-data-grid';
import {
  Add as AddIcon,
  Visibility as ViewIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Payment as PaymentIcon,
  Download as DownloadIcon,
  AccountBalanceWallet as WalletIcon,
  HourglassEmpty as PendingIcon,
  TrendingUp as TrendingUpIcon,
  MonetizationOn as MoneyIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import {
  mockTransactions,
  Transaction,
  PaymentType,
  PaymentStatus,
  formatCurrency,
  getPaymentTypeLabel,
  getPaymentTypeColor,
  getStatusColor,
  calculateWalletStats,
  defaultCommissionSettings,
  CommissionSettings,
} from '@/app/lib/payments';
import {
  TransactionDetailsDialog,
  PaymentApprovalDialog,
  CommissionSettingsDialog,
} from '@/app/components/Payments';
import { useIsClient } from '@/app/utils/clientDate';

type TabValue = 'all' | 'pending' | 'completed' | 'commission' | 'referral';

// Use ISO string for reference date to ensure SSR consistency
const REFERENCE_DATE_ISO = '2024-02-05';
const REFERENCE_DATE = new Date(REFERENCE_DATE_ISO);

export default function PaymentsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [activeTab, setActiveTab] = useState<TabValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<PaymentType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | 'all'>('all');
  const [partnerFilter, setPartnerFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const isClient = useIsClient();

  // Dialog states
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [approvalOpen, setApprovalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [selectedRows, setSelectedRows] = useState<GridRowSelectionModel>({
    type: 'include',
    ids: new Set(),
  });
  const [commissionSettings, setCommissionSettings] = useState<CommissionSettings>(
    defaultCommissionSettings
  );

  // Stats
  const walletStats = useMemo(
    () => calculateWalletStats(transactions, REFERENCE_DATE),
    [transactions]
  );

  // Get unique partners for filter
  const uniquePartners = useMemo(() => {
    const partners = Array.from(new Set(transactions.map((t) => t.partnerName))).sort();
    return partners;
  }, [transactions]);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      // Tab filter
      if (activeTab === 'pending' && txn.status !== 'pending') return false;
      if (activeTab === 'completed' && txn.status !== 'paid') return false;
      if (activeTab === 'commission' && txn.type !== 'commission') return false;
      if (activeTab === 'referral' && txn.type !== 'referral') return false;

      // Type filter
      if (typeFilter !== 'all' && txn.type !== typeFilter) return false;

      // Status filter
      if (statusFilter !== 'all' && txn.status !== statusFilter) return false;

      // Partner filter
      if (partnerFilter !== 'all' && txn.partnerName !== partnerFilter) return false;

      // Date range filter
      if (dateRange.start && new Date(txn.date) < new Date(dateRange.start)) return false;
      if (dateRange.end && new Date(txn.date) > new Date(dateRange.end)) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          txn.id.toLowerCase().includes(query) ||
          txn.partnerName.toLowerCase().includes(query) ||
          txn.description.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [transactions, activeTab, typeFilter, statusFilter, partnerFilter, dateRange, searchQuery]);

  // Handlers
  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setDetailsOpen(true);
  };

  const handleApprove = (transaction: Transaction) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === transaction.id
          ? {
              ...t,
              status: 'approved' as PaymentStatus,
              statusHistory: [
                ...t.statusHistory,
                {
                  id: `SH${t.id}${t.statusHistory.length}`,
                  timestamp: new Date(REFERENCE_DATE_ISO),
                  status: 'approved' as PaymentStatus,
                  note: 'Transaction approved by admin',
                  updatedBy: 'Admin',
                },
              ],
            }
          : t
      )
    );
  };

  const handleReject = (transaction: Transaction, reason: string) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === transaction.id
          ? {
              ...t,
              status: 'rejected' as PaymentStatus,
              statusHistory: [
                ...t.statusHistory,
                {
                  id: `SH${Date.now()}`,
                  timestamp: new Date(),
                  status: 'rejected' as PaymentStatus,
                  note: reason,
                  updatedBy: 'Admin',
                },
              ],
            }
          : t
      )
    );
  };

  const handleMarkAsPaid = (transaction: Transaction, paymentMethod: string, referenceId: string) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === transaction.id
          ? {
              ...t,
              status: 'paid' as PaymentStatus,
              paymentMethod,
              referenceId,
              statusHistory: [
                ...t.statusHistory,
                {
                  id: `SH${t.id}${t.statusHistory.length}`,
                  timestamp: new Date(REFERENCE_DATE_ISO),
                  status: 'paid' as PaymentStatus,
                  note: `Payment processed via ${paymentMethod}`,
                  updatedBy: 'Admin',
                },
              ],
            }
          : t
      )
    );
  };

  const handleBulkApprove = () => {
    const selectedTransactions = transactions.filter((t) => selectedRows.ids.has(t.id));
    if (selectedTransactions.length > 0) {
      setApprovalOpen(true);
    }
  };

  const handleBulkPayment = (
    selectedTransactions: Transaction[],
    paymentMethod: string,
    referenceId: string
  ) => {
    setTransactions((prev) =>
      prev.map((t) => {
        if (selectedTransactions.find((st) => st.id === t.id)) {
          return {
            ...t,
            status: 'paid' as PaymentStatus,
            paymentMethod,
            referenceId,
            statusHistory: [
              ...t.statusHistory,
              {
                id: `SH${t.id}${t.statusHistory.length}`,
                timestamp: new Date(REFERENCE_DATE_ISO),
                status: 'paid' as PaymentStatus,
                note: `Bulk payment processed via ${paymentMethod}`,
                updatedBy: 'Admin',
              },
            ],
          };
        }
        return t;
      })
    );
    setSelectedRows({ type: 'include', ids: new Set() });
  };

  const handleExport = () => {
    alert('Export functionality - To be implemented');
  };

  const handleSaveSettings = (settings: CommissionSettings) => {
    setCommissionSettings(settings);
    alert('Commission settings saved successfully!');
  };

  const getSelectedTransactions = (): Transaction[] => {
    return transactions.filter((t) => selectedRows.ids.has(t.id));
  };

  // DataGrid columns
  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'Transaction ID',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 150,
      renderCell: (params) => {
        if (!params.value) return null;
        return (
          <Chip
            label={getPaymentTypeLabel(params.value as PaymentType)}
            color={getPaymentTypeColor(params.value as PaymentType)}
            size="small"
            variant="outlined"
          />
        );
      },
    },
    {
      field: 'partnerName',
      headerName: 'Partner/User',
      flex: 1,
      minWidth: 180,
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 130,
      renderCell: (params) => {
        const txn = params.row as Transaction;
        return (
          <Typography
            variant="body2"
            sx={{
              fontWeight: 700,
              color: txn.transactionType === 'credit' ? 'success.main' : 'error.main',
            }}
          >
            {txn.transactionType === 'credit' ? '+' : '-'}
            {formatCurrency(params.value as number)}
          </Typography>
        );
      },
    },
    {
      field: 'description',
      headerName: 'Details',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => {
        if (!params.value) return null;
        return (
          <Chip
            label={String(params.value).toUpperCase()}
            color={getStatusColor(params.value as PaymentStatus)}
            size="small"
          />
        );
      },
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 120,
        renderCell: (params) => {
          const dateStr = params.value instanceof Date 
            ? params.value.toISOString().split('T')[0]
            : String(params.value).split('T')[0];
          const [y, m, d] = dateStr.split('-');
          return `${d}-${m}-${y}`;
        },
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      getActions: (params: GridRowParams) => {
        const transaction = params.row as Transaction;
        const baseActions = [
          <GridActionsCellItem
            key="view"
            icon={<ViewIcon fontSize="small" />}
            label="View"
            onClick={() => handleViewDetails(transaction)}
            showInMenu={false}
          />,
        ];

        if (transaction.status === 'pending') {
          baseActions.push(
            <GridActionsCellItem
              key="approve"
              icon={<ApproveIcon fontSize="small" />}
              label="Approve"
              onClick={() => handleApprove(transaction)}
              showInMenu={false}
            />
          );
          baseActions.push(
            <GridActionsCellItem
              key="reject"
              icon={<RejectIcon fontSize="small" />}
              label="Reject"
              onClick={() => {
                setSelectedTransaction(transaction);
                setDetailsOpen(true);
              }}
              showInMenu={false}
            />
          );
        }

        if (transaction.status === 'approved') {
          baseActions.push(
            <GridActionsCellItem
              key="pay"
              icon={<PaymentIcon fontSize="small" />}
              label="Mark as Paid"
              onClick={() => {
                setSelectedTransaction(transaction);
                setDetailsOpen(true);
              }}
              showInMenu={false}
            />
          );
        }

        return baseActions;
      },
    },
  ];

  const pendingCount = transactions.filter((t) => t.status === 'pending').length;
  const completedCount = transactions.filter((t) => t.status === 'paid').length;
  const commissionCount = transactions.filter((t) => t.type === 'commission').length;
  const referralCount = transactions.filter((t) => t.type === 'referral').length;

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '1.75rem', sm: '2.125rem' },
            }}
          >
            Wallet & Payments
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage wallet balance, transactions, and commission payments
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<SettingsIcon />} onClick={() => setSettingsOpen(true)}>
            Settings
          </Button>
          <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExport}>
            Export
          </Button>
          {selectedRows.ids.size > 0 && (
            <Button variant="contained" startIcon={<PaymentIcon />} onClick={handleBulkApprove}>
              Process ({selectedRows.ids.size})
            </Button>
          )}
        </Box>
      </Box>

      {/* Summary Cards */}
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
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'success.50',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <WalletIcon sx={{ color: 'success.main', fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {walletStats ? formatCurrency(walletStats.total) : '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Wallet Balance
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'warning.50',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <PendingIcon sx={{ color: 'warning.main', fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {walletStats ? formatCurrency(walletStats.pendingSettlements) : '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending Settlements
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'info.50',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <TrendingUpIcon sx={{ color: 'info.main', fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {walletStats ? formatCurrency(walletStats.paidThisMonth) : '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Paid This Month
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: 'primary.50',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MoneyIcon sx={{ color: 'primary.main', fontSize: 28 }} />
              </Box>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {walletStats ? formatCurrency(walletStats.totalCommissionEarned) : '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Commission Earned
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ px: 2 }}>
          <Tab label="All Transactions" value="all" />
          <Tab
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                Pending Settlements
                {pendingCount > 0 && (
                  <Chip label={pendingCount} size="small" color="warning" />
                )}
              </Box>
            }
            value="pending"
          />
          <Tab
            label={`Completed Payments (${completedCount})`}
            value="completed"
          />
          <Tab label={`Partner Commissions (${commissionCount})`} value="commission" />
          <Tab label={`Referral Earnings (${referralCount})`} value="referral" />
        </Tabs>
      </Paper>

      {/* Filters */}
      {isClient ? (
        <Paper sx={{ p: 3, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
                lg: 'repeat(5, 1fr)',
              },
              gap: 2,
              mb: 2,
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <TextField
              fullWidth
              select
              size="small"
              label="Payment Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as PaymentType | 'all')}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="commission">Commission</MenuItem>
              <MenuItem value="referral">Referral</MenuItem>
              <MenuItem value="penalty">Penalty</MenuItem>
              <MenuItem value="refund">Refund</MenuItem>
            </TextField>

            <TextField
              fullWidth
              select
              size="small"
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as PaymentStatus | 'all')}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="approved">Approved</MenuItem>
              <MenuItem value="paid">Paid</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
            </TextField>

            <TextField
              fullWidth
              select
              size="small"
              label="Partner"
              value={partnerFilter}
              onChange={(e) => setPartnerFilter(e.target.value)}
            >
              <MenuItem value="all">All Partners</MenuItem>
              {uniquePartners.map((partner) => (
                <MenuItem key={partner} value={partner}>
                  {partner}
                </MenuItem>
              ))}
            </TextField>

            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
              {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
              },
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              size="small"
              type="date"
              label="From Date"
              value={dateRange.start}
              onChange={(e) => setDateRange((prev) => ({ ...prev, start: e.target.value }))}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              fullWidth
              size="small"
              type="date"
              label="To Date"
              value={dateRange.end}
              onChange={(e) => setDateRange((prev) => ({ ...prev, end: e.target.value }))}
              InputLabelProps={{ shrink: true }}
            />
          </Box>
        </Paper>
      ) : (
        <Paper sx={{ p: 3, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Box sx={{ height: 96, bgcolor: 'grey.50', borderRadius: 2 }} />
        </Paper>
      )}

      {/* DataGrid */}
      {isClient ? (
        <Paper sx={{ height: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <DataGrid
            rows={filteredTransactions}
            columns={columns}
            checkboxSelection
            disableRowSelectionOnClick
            rowSelectionModel={selectedRows}
            onRowSelectionModelChange={(newSelection) => setSelectedRows(newSelection)}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 10 },
              },
            }}
            pageSizeOptions={[10, 25, 50, 100]}
            sx={{
              border: 'none',
              '& .MuiDataGrid-columnHeader': {
                bgcolor: 'grey.50',
                fontWeight: 600,
                fontSize: '0.875rem',
              },
              '& .MuiDataGrid-cell': {
                borderColor: 'divider',
              },
              '& .MuiDataGrid-row:hover': {
                bgcolor: 'action.hover',
              },
            }}
          />
        </Paper>
      ) : (
        <Paper sx={{ height: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography color="text.secondary">Loading transactions...</Typography>
        </Paper>
      )}

      {/* Dialogs */}
      <TransactionDetailsDialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        transaction={selectedTransaction}
        onApprove={handleApprove}
        onReject={handleReject}
        onMarkAsPaid={handleMarkAsPaid}
      />

      <PaymentApprovalDialog
        open={approvalOpen}
        onClose={() => setApprovalOpen(false)}
        transactions={getSelectedTransactions()}
        onProcess={handleBulkPayment}
      />

      <CommissionSettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveSettings}
        initialSettings={commissionSettings}
      />
    </Box>
  );
}
