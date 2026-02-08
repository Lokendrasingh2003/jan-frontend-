'use client';

import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  InputAdornment,
  useMediaQuery,
  useTheme,
  Grid,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Warning as WarningIcon,
  Visibility as VisibilityIcon,
  Assignment as AssignmentIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import {
  GrievanceDetailsDialog,
  GrievanceForm,
  AssignDialog,
  GrievanceCard,
} from '@/app/components/Grievances';
import { mockGrievances, mockGrievanceStats, mockAdmins } from '@/app/lib/grievances';
import { FadeIn, AnimatedCard } from '@/app/components/UI';
import { useAnimatedNumber, usePageTransition } from '@/app/hooks';
import type {
  GrievanceTicket,
  GrievanceStatus,
  GrievancePriority,
  GrievanceCategory,
  GrievanceFormData,
} from '@/app/types';

type FilterStatus = 'all' | GrievanceStatus;
type FilterPriority = 'all' | GrievancePriority;
type FilterCategory = 'all' | GrievanceCategory;

export default function GrievancesPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isMounted = usePageTransition();
  
  // State
  const [grievances, setGrievances] = useState<GrievanceTicket[]>(mockGrievances);
  const [stats, setStats] = useState(mockGrievanceStats);
  const [selectedGrievance, setSelectedGrievance] = useState<GrievanceTicket | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [assigningTicketId, setAssigningTicketId] = useState('');
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<FilterPriority>('all');
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>('all');

  // Animated stats
  const totalOpen = useAnimatedNumber(stats.totalOpen, 1000);
  const resolvedToday = useAnimatedNumber(stats.resolvedToday, 1000);
  const criticalIssues = useAnimatedNumber(stats.criticalIssues, 1000);

  // Filtered Data
  const filteredGrievances = useMemo(() => {
    return grievances.filter((grievance) => {
      const matchesSearch =
        searchQuery === '' ||
        grievance.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grievance.ticketId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        grievance.submitter.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || grievance.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || grievance.priority === priorityFilter;
      const matchesCategory = categoryFilter === 'all' || grievance.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    });
  }, [grievances, searchQuery, statusFilter, priorityFilter, categoryFilter]);

  // Handlers
  const handleViewDetails = (grievance: GrievanceTicket) => {
    setSelectedGrievance(grievance);
    setDetailsOpen(true);
  };

  const handleCreateGrievance = (data: GrievanceFormData) => {
    const newGrievance: GrievanceTicket = {
      id: `grv-${Date.now()}`,
      ticketId: `TKT-2024-${String(grievances.length + 1).padStart(3, '0')}`,
      subject: data.subject,
      description: data.description,
      category: data.category,
      priority: data.priority,
      status: 'new',
      submitter: {
        id: data.submitterId,
        name: 'New Submitter',
        email: 'submitter@email.com',
        phone: '+91 98765 00000',
        type: data.submitterType,
      },
      assignedTo: null,
      attachments: [],
      conversation: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setGrievances([newGrievance, ...grievances]);
    alert('Grievance created successfully!');
  };

  const handleStatusChange = (grievanceId: string, newStatus: GrievanceStatus) => {
    setGrievances(
      grievances.map((g) =>
        g.id === grievanceId
          ? { ...g, status: newStatus, updatedAt: new Date() }
          : g
      )
    );
    alert(`Status updated to ${newStatus.replace('_', ' ').toUpperCase()}`);
  };

  const handleReply = (grievanceId: string, message: string) => {
    setGrievances(
      grievances.map((g) =>
        g.id === grievanceId
          ? {
              ...g,
              conversation: [
                ...g.conversation,
                {
                  id: `msg-${Date.now()}`,
                  author: {
                    id: 'adm-001',
                    name: 'Admin User',
                    type: 'admin' as const,
                  },
                  message,
                  timestamp: new Date(),
                },
              ],
              updatedAt: new Date(),
            }
          : g
      )
    );
    alert('Reply sent successfully!');
  };

  const handleAssignClick = (grievanceId: string) => {
    const grievance = grievances.find((g) => g.id === grievanceId);
    if (grievance) {
      setAssigningTicketId(grievance.ticketId);
      setAssignDialogOpen(true);
    }
  };

  const handleAssign = (assigneeId: string, note?: string) => {
    const assignee = mockAdmins.find((a) => a.id === assigneeId);
    if (assignee) {
      const grievance = grievances.find((g) => g.ticketId === assigningTicketId);
      if (grievance) {
        setGrievances(
          grievances.map((g) =>
            g.ticketId === assigningTicketId
              ? {
                  ...g,
                  assignedTo: assignee,
                  status: 'in_progress' as GrievanceStatus,
                  updatedAt: new Date(),
                }
              : g
          )
        );
        alert(`Ticket assigned to ${assignee.name}`);
      }
    }
  };

  const handleEscalate = (grievanceId: string) => {
    alert('Escalation feature - will notify senior management');
  };

  const handleCloseTicket = (grievanceId: string) => {
    setGrievances(
      grievances.map((g) =>
        g.id === grievanceId
          ? { ...g, status: 'closed' as GrievanceStatus, updatedAt: new Date() }
          : g
      )
    );
    alert('Ticket closed successfully!');
  };

  // DataGrid Columns
  const columns: GridColDef[] = [
    {
      field: 'ticketId',
      headerName: 'Ticket ID',
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight={600}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'submitter',
      headerName: 'User/Partner',
      width: 200,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2">{params.value.name}</Typography>
          <Chip
            label={params.value.type.toUpperCase()}
            size="small"
            sx={{ height: 18, fontSize: '0.65rem', mt: 0.5 }}
          />
        </Box>
      ),
    },
    {
      field: 'category',
      headerName: 'Category',
      width: 150,
      renderCell: (params) => (
        <Chip
          label={params.value.split('_').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          size="small"
          variant="outlined"
        />
      ),
    },
    {
      field: 'subject',
      headerName: 'Subject',
      width: 250,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 120,
      renderCell: (params) => {
        const colors: Record<string, string> = {
          critical: '#D32F2F',
          high: '#F57C00',
          medium: '#FFA000',
          low: '#388E3C',
        };
        return (
          <Chip
            label={params.value.toUpperCase()}
            size="small"
            sx={{
              backgroundColor: colors[params.value],
              color: 'white',
              fontWeight: 600,
            }}
          />
        );
      },
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 130,
      renderCell: (params) => {
        const colors: Record<string, string> = {
          new: '#1976D2',
          in_progress: '#F57C00',
          resolved: '#388E3C',
          closed: '#757575',
        };
        return (
          <Chip
            label={params.value.replace('_', ' ').toUpperCase()}
            size="small"
            sx={{
              backgroundColor: colors[params.value],
              color: 'white',
            }}
          />
        );
      },
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      width: 130,
      renderCell: (params) => (
        <Typography variant="caption">
          {params.value.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </Typography>
      ),
    },
    {
      field: 'assignedTo',
      headerName: 'Assigned To',
      width: 150,
      renderCell: (params) =>
        params.value ? (
          <Typography variant="body2">{params.value.name}</Typography>
        ) : (
          <Chip label="Unassigned" size="small" color="warning" />
        ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View Details" arrow>
            <IconButton
              size="small"
              color="primary"
              onClick={() => handleViewDetails(params.row)}
              aria-label="View ticket details"
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {!params.row.assignedTo && (
            <Tooltip title="Assign Ticket" arrow>
              <IconButton
                size="small"
                color="secondary"
                onClick={() => handleAssignClick(params.row.id)}
                aria-label="Assign ticket"
              >
                <AssignmentIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          {params.row.status !== 'closed' && (
            <Tooltip title="Close Ticket" arrow>
              <IconButton
                size="small"
                color="error"
                onClick={() => handleCloseTicket(params.row.id)}
                aria-label="Close ticket"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      ),
    },
  ];

  return (
    <>
      <Box sx={{
        p: { xs: 2, sm: 3 },
        opacity: isMounted ? 1 : 0,
        transition: 'opacity 0.3s ease-in',
      }}>
        {/* Header */}
        <FadeIn>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h4" fontWeight={700} color="#001F5C" gutterBottom>
                Grievances & Support
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage and resolve customer grievances and support tickets
              </Typography>
            </Box>
            <Tooltip title="Create a new support ticket" arrow>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setFormOpen(true)}
                sx={{ textTransform: 'none' }}
                aria-label="Create new ticket"
              >
                New Ticket
              </Button>
            </Tooltip>
          </Box>
        </FadeIn>

        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <FadeIn delay={100}>
              <AnimatedCard>
                <Card sx={{ borderTop: '4px solid #F57C00', height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h4" fontWeight={700} color="#F57C00" aria-label={`${totalOpen} total open tickets`}>
                          {totalOpen}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Open
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          bgcolor: '#FFF3E0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-hidden="true"
                      >
                        <TrendingUpIcon sx={{ fontSize: 32, color: '#F57C00' }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </FadeIn>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FadeIn delay={200}>
              <AnimatedCard>
                <Card sx={{ borderTop: '4px solid #388E3C', height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h4" fontWeight={700} color="#388E3C" aria-label={`${resolvedToday} tickets resolved today`}>
                          {resolvedToday}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Resolved Today
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          bgcolor: '#E8F5E9',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-hidden="true"
                      >
                        <CheckCircleIcon sx={{ fontSize: 32, color: '#388E3C' }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </FadeIn>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FadeIn delay={300}>
              <AnimatedCard>
                <Card sx={{ borderTop: '4px solid #1976D2', height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h4" fontWeight={700} color="#1976D2" aria-label={`${stats.avgResolutionTime} average resolution time`}>
                          {stats.avgResolutionTime}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Avg Resolution
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          bgcolor: '#E3F2FD',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-hidden="true"
                      >
                        <ScheduleIcon sx={{ fontSize: 32, color: '#1976D2' }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </FadeIn>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <FadeIn delay={400}>
              <AnimatedCard>
                <Card sx={{ borderTop: '4px solid #D32F2F', height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h4" fontWeight={700} color="#D32F2F" aria-label={`${criticalIssues} critical issues`}>
                          {criticalIssues}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Critical Issues
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: '50%',
                          bgcolor: '#FFEBEE',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-hidden="true"
                      >
                        <WarningIcon sx={{ fontSize: 32, color: '#D32F2F' }} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </AnimatedCard>
            </FadeIn>
          </Grid>
        </Grid>

        {/* Filters */}
        <FadeIn delay={500}>
          <Card sx={{ mb: 3, p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <FilterListIcon color="action" aria-hidden="true" />
              <TextField
                placeholder="Search by ticket ID, subject, or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                size="small"
                sx={{ minWidth: { xs: '100%', sm: 300 }, flex: 1 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                aria-label="Search tickets"
              />

              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 150 } }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value as FilterStatus)}
                  aria-label="Filter by status"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="new">New</MenuItem>
                  <MenuItem value="in_progress">In Progress</MenuItem>
                  <MenuItem value="resolved">Resolved</MenuItem>
                  <MenuItem value="closed">Closed</MenuItem>
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 150 } }}>
                <InputLabel>Priority</InputLabel>
                <Select
                  value={priorityFilter}
                  label="Priority"
                  onChange={(e) => setPriorityFilter(e.target.value as FilterPriority)}
                  aria-label="Filter by priority"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                  <MenuItem value="critical">Critical</MenuItem>
                </Select>
              </FormControl>

              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 150 } }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={categoryFilter}
                  label="Category"
                  onChange={(e) => setCategoryFilter(e.target.value as FilterCategory)}
                  aria-label="Filter by category"
                >
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="technical">Technical</MenuItem>
                  <MenuItem value="billing">Billing</MenuItem>
                  <MenuItem value="emergency_issue">Emergency Issue</MenuItem>
                  <MenuItem value="partner_issue">Partner Issue</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Card>
        </FadeIn>

        {/* Data Grid or Card View */}
        <FadeIn delay={600}>
          {isMobile ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }} role="list" aria-label="Grievance tickets">
              {filteredGrievances.map((grievance) => (
                <GrievanceCard
                  key={grievance.id}
                  grievance={grievance}
                  onView={handleViewDetails}
                  onAssign={handleAssignClick}
                />
              ))}
            </Box>
          ) : (
            <Card>
              <DataGrid
                rows={filteredGrievances}
                columns={columns}
                initialState={{
                  pagination: {
                    paginationModel: { page: 0, pageSize: 10 },
                  },
                }}
                pageSizeOptions={[10, 25, 50]}
                checkboxSelection
                disableRowSelectionOnClick
                autoHeight
                sx={{
                  '& .MuiDataGrid-cell': {
                    py: 1,
                  },
                }}
                aria-label="Grievance tickets table"
              />
            </Card>
          )}
        </FadeIn>

        {/* Dialogs */}
        <GrievanceDetailsDialog
          open={detailsOpen}
          grievance={selectedGrievance}
          onClose={() => {
            setDetailsOpen(false);
            setSelectedGrievance(null);
          }}
          onStatusChange={handleStatusChange}
          onReply={handleReply}
          onAssign={handleAssignClick}
          onEscalate={handleEscalate}
        />

        <GrievanceForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          onSubmit={handleCreateGrievance}
        />

        <AssignDialog
          open={assignDialogOpen}
          ticketId={assigningTicketId}
          onClose={() => {
            setAssignDialogOpen(false);
            setAssigningTicketId('');
          }}
          onAssign={handleAssign}
        />
      </Box>
    </>
  );
}
