'use client';

import React, { useState, useMemo } from 'react';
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
} from '@mui/material';
import { DataGrid, GridColDef, GridActionsCellItem, GridRowParams } from '@mui/x-data-grid';
import {
  Add as AddIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Block as BlockIcon,
  Download as DownloadIcon,
  People as PeopleIcon,
  HourglassEmpty as PendingIcon,
  TrendingUp as TrendingUpIcon,
  Business as BusinessIcon,
} from '@mui/icons-material';
import {
  mockPartners,
  Partner,
  PartnerStatus,
  PartnerType,
  getPartnerTypeLabel,
  getStatusColor,
  getPartnerStats,
  formatCurrency,
  INDIAN_STATES,
} from '@/app/lib/partners';
import { PartnerForm, PartnerDetailsDialog, ApprovalDialog } from '@/app/components/Partners';

type TabValue = 'all' | 'state' | 'district' | 'pending';

export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>(mockPartners);
  const [activeTab, setActiveTab] = useState<TabValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<PartnerStatus | 'all'>('all');
  const [stateFilter, setStateFilter] = useState<string>('all');

  // Dialog states
  const [formOpen, setFormOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [approvalOpen, setApprovalOpen] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');

  // Stats
  const stats = getPartnerStats(partners);

  // Filtered partners
  const filteredPartners = useMemo(() => {
    return partners.filter((partner) => {
      // Tab filter
      if (activeTab === 'state' && partner.type !== 'state') return false;
      if (activeTab === 'district' && partner.type !== 'district') return false;
      if (activeTab === 'pending' && partner.status !== 'pending') return false;

      // Status filter
      if (statusFilter !== 'all' && partner.status !== statusFilter) return false;

      // State filter
      if (stateFilter !== 'all' && partner.state !== stateFilter) return false;

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          partner.id.toLowerCase().includes(query) ||
          partner.name.toLowerCase().includes(query) ||
          partner.email.toLowerCase().includes(query) ||
          partner.companyName.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [partners, activeTab, statusFilter, stateFilter, searchQuery]);

  // Handlers
  const handleAddPartner = () => {
    setFormMode('add');
    setSelectedPartner(null);
    setFormOpen(true);
  };

  const handleEditPartner = (partner: Partner) => {
    setFormMode('edit');
    setSelectedPartner(partner);
    setFormOpen(true);
  };

  const handleViewDetails = (partner: Partner) => {
    setSelectedPartner(partner);
    setDetailsOpen(true);
  };

  const handleApprovalFlow = (partner: Partner) => {
    setSelectedPartner(partner);
    setApprovalOpen(true);
  };

  const handleSavePartner = (partnerData: Partial<Partner>) => {
    if (formMode === 'add') {
      setPartners((prev) => [...prev, partnerData as Partner]);
    } else if (selectedPartner) {
      setPartners((prev) =>
        prev.map((p) => (p.id === selectedPartner.id ? { ...p, ...partnerData } : p))
      );
    }
    setFormOpen(false);
  };

  const handleApprove = (partner: Partner, sendWelcomeEmail: boolean) => {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === partner.id
          ? {
              ...p,
              status: 'active' as PartnerStatus,
              activityLog: [
                {
                  id: `A${Date.now()}`,
                  timestamp: new Date(),
                  action: 'Application Approved',
                  description: sendWelcomeEmail
                    ? 'Application approved and welcome email sent'
                    : 'Application approved',
                  performer: 'Admin',
                },
                ...p.activityLog,
              ],
            }
          : p
      )
    );
    setApprovalOpen(false);
  };

  const handleReject = (partner: Partner, reason: string) => {
    setPartners((prev) =>
      prev.map((p) =>
        p.id === partner.id
          ? {
              ...p,
              status: 'inactive' as PartnerStatus,
              activityLog: [
                {
                  id: `A${Date.now()}`,
                  timestamp: new Date(),
                  action: 'Application Rejected',
                  description: `Rejection reason: ${reason}`,
                  performer: 'Admin',
                },
                ...p.activityLog,
              ],
            }
          : p
      )
    );
    setApprovalOpen(false);
  };

  const handleDeactivate = (partner: Partner) => {
    if (confirm(`Are you sure you want to deactivate ${partner.name}?`)) {
      setPartners((prev) =>
        prev.map((p) =>
          p.id === partner.id
            ? {
                ...p,
                status: 'inactive' as PartnerStatus,
                activityLog: [
                  {
                    id: `A${Date.now()}`,
                    timestamp: new Date(),
                    action: 'Account Suspended',
                    description: 'Partner account deactivated by admin',
                    performer: 'Admin',
                  },
                  ...p.activityLog,
                ],
              }
            : p
        )
      );
      setDetailsOpen(false);
    }
  };

  const handleMessage = (partner: Partner) => {
    alert(`Message feature for ${partner.name} - To be implemented`);
  };

  const handleExport = () => {
    alert('Export functionality - To be implemented');
  };

  // DataGrid columns
  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'Partner ID',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      minWidth: 180,
    },
    {
      field: 'type',
      headerName: 'Type',
      width: 150,
      renderCell: (params) => (
        <Chip
          label={getPartnerTypeLabel(params.value as PartnerType)}
          color="primary"
          size="small"
          variant="outlined"
        />
      ),
    },
    {
      field: 'state',
      headerName: 'Location',
      flex: 1,
      minWidth: 180,
      renderCell: (params) => {
        const partner = params.row as Partner;
        return (
          <Box>
            <Typography variant="body2">{partner.state}</Typography>
            {partner.district && (
              <Typography variant="caption" color="text.secondary">
                {partner.district}
              </Typography>
            )}
          </Box>
        );
      },
    },
    {
      field: 'commissionRate',
      headerName: 'Commission',
      width: 120,
      renderCell: (params) => `${params.value}%`,
    },
    {
      field: 'totalRevenue',
      headerName: 'Revenue Generated',
      width: 150,
      renderCell: (params) => formatCurrency(params.value as number),
    },
    {
      field: 'joinDate',
      headerName: 'Join Date',
      width: 120,
      renderCell: (params) =>
        new Date(params.value).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value.toUpperCase()}
          color={getStatusColor(params.value as PartnerStatus)}
          size="small"
        />
      ),
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      getActions: (params: GridRowParams) => {
        const partner = params.row as Partner;
        const baseActions = [
          <GridActionsCellItem
            key="view"
            icon={<ViewIcon />}
            label="View"
            onClick={() => handleViewDetails(partner)}
          />,
          <GridActionsCellItem
            key="edit"
            icon={<EditIcon />}
            label="Edit"
            onClick={() => handleEditPartner(partner)}
          />,
        ];

        if (partner.status === 'pending') {
          baseActions.push(
            <GridActionsCellItem
              key="approve"
              icon={<ApproveIcon />}
              label="Approve/Reject"
              onClick={() => handleApprovalFlow(partner)}
            />
          );
        } else if (partner.status === 'active') {
          baseActions.push(
            <GridActionsCellItem
              key="deactivate"
              icon={<BlockIcon />}
              label="Deactivate"
              onClick={() => handleDeactivate(partner)}
            />
          );
        }

        return baseActions;
      },
    },
  ];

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
              Partner Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage state and district partners across India
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleExport}>
              Export
            </Button>
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddPartner}>
              Add Partner
            </Button>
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
                    bgcolor: 'primary.50',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PeopleIcon sx={{ color: 'primary.main', fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {stats.totalPartners}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Partners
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
                    {stats.pendingApprovals}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pending Approvals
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
                    bgcolor: 'success.50',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TrendingUpIcon sx={{ color: 'success.main', fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {stats.activeStatePartners}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    State Partners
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
                  <BusinessIcon sx={{ color: 'info.main', fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {stats.activeDistrictPartners}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    District Partners
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Tabs */}
        <Paper sx={{ mb: 3 }}>
          <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ px: 2 }}>
            <Tab label="All Partners" value="all" />
            <Tab label="State Partners" value="state" />
            <Tab label="District Partners" value="district" />
            <Tab
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Pending Approvals
                  {stats.pendingApprovals > 0 && (
                    <Chip label={stats.pendingApprovals} size="small" color="warning" />
                  )}
                </Box>
              }
              value="pending"
            />
          </Tabs>
        </Paper>

        {/* Filters */}
        <Paper sx={{ p: 3, mb: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: '2fr 1fr 1fr auto',
              },
              gap: 2,
              alignItems: 'center',
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search by ID, name, email, company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <TextField
              fullWidth
              select
              size="small"
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as PartnerStatus | 'all')}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
            </TextField>

            <TextField
              fullWidth
              select
              size="small"
              label="State"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              <MenuItem value="all">All States</MenuItem>
              {INDIAN_STATES.map((state) => (
                <MenuItem key={state} value={state}>
                  {state}
                </MenuItem>
              ))}
            </TextField>

            <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
              {filteredPartners.length} partner{filteredPartners.length !== 1 ? 's' : ''} found
            </Typography>
          </Box>
        </Paper>

        {/* DataGrid */}
        <Paper sx={{ height: 600, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <DataGrid
            rows={filteredPartners}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { pageSize: 10 },
              },
            }}
            pageSizeOptions={[10, 25, 50]}
            disableRowSelectionOnClick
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

        {/* Dialogs */}
        <PartnerForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          onSave={handleSavePartner}
          partner={selectedPartner}
          mode={formMode}
        />

        <PartnerDetailsDialog
          open={detailsOpen}
          onClose={() => setDetailsOpen(false)}
          partner={selectedPartner}
          onEdit={handleEditPartner}
          onApprove={selectedPartner?.status === 'pending' ? handleApprovalFlow : undefined}
          onDeactivate={selectedPartner?.status === 'active' ? handleDeactivate : undefined}
          onMessage={handleMessage}
        />

        <ApprovalDialog
          open={approvalOpen}
          onClose={() => setApprovalOpen(false)}
          partner={selectedPartner}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      </Box>
  );
}
