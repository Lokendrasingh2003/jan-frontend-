'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  useTheme,
  alpha,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import BannerCard from '@/app/components/Banners/BannerCard';
import BannerForm from '@/app/components/Banners/BannerForm';
import { CustomDataTable, ConfirmDialog } from '@/app/components/UI';

interface Banner {
  id: string;
  title: string;
  description: string;
  image: string;
  startDate: string;
  endDate: string;
  targetUrl?: string;
  status: 'active' | 'scheduled' | 'expired' | 'inactive';
}

// Sample data
const sampleBanners: Banner[] = [
  {
    id: '1',
    title: 'Emergency Alert System',
    description: 'Quick response network for critical situations and emergency services',
    image: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=800&h=400&fit=crop',
    startDate: '2026-01-01T00:00',
    endDate: '2026-12-31T23:59',
    targetUrl: 'https://example.com/emergency',
    status: 'active',
  },
  {
    id: '2',
    title: 'Blood Bank Campaign',
    description: 'Join our community blood donation drive and save lives',
    image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&h=400&fit=crop',
    startDate: '2026-02-10T09:00',
    endDate: '2026-03-10T18:00',
    targetUrl: 'https://example.com/blood-bank',
    status: 'scheduled',
  },
  {
    id: '3',
    title: 'Insurance Awareness',
    description: 'Protect yourself and your loved ones with comprehensive coverage',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
    startDate: '2025-11-01T00:00',
    endDate: '2025-12-31T23:59',
    status: 'expired',
  },
  {
    id: '4',
    title: 'Health Checkup Drive',
    description: 'Free health screening for all community members',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop',
    startDate: '2026-02-01T00:00',
    endDate: '2026-02-28T23:59',
    status: 'inactive',
  },
];

export default function BannersPage() {
  const theme = useTheme();
  const [banners, setBanners] = useState<Banner[]>(sampleBanners);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [formOpen, setFormOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | undefined>();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [bannerToDelete, setBannerToDelete] = useState<string | null>(null);
  const [previewBanner, setPreviewBanner] = useState<Banner | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // Filter banners
  const filteredBanners = banners.filter((banner) => {
    const matchesSearch =
      banner.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      banner.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || banner.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddNew = () => {
    setEditingBanner(undefined);
    setFormOpen(true);
  };

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    setBannerToDelete(id);
    setDeleteConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (bannerToDelete) {
      setBanners((prev) => prev.filter((b) => b.id !== bannerToDelete));
      setSnackbar({ open: true, message: 'Banner deleted successfully', severity: 'success' });
      setBannerToDelete(null);
    }
    setDeleteConfirmOpen(false);
  };

  const handleSave = (data: any) => {
    if (editingBanner) {
      // Update existing banner
      setBanners((prev) =>
        prev.map((b) => (b.id === editingBanner.id ? { ...data, id: editingBanner.id } : b))
      );
      setSnackbar({ open: true, message: 'Banner updated successfully', severity: 'success' });
    } else {
      // Add new banner
      const newBanner: Banner = {
        ...data,
        id: `banner-${Date.now()}`,
        status: data.status || 'inactive',
      };
      setBanners((prev) => [newBanner, ...prev]);
      setSnackbar({ open: true, message: 'Banner created successfully', severity: 'success' });
    }
  };

  const handlePreview = (banner: Banner) => {
    setPreviewBanner(banner);
  };

  const tableColumns = [
    {
      field: 'image',
      headerName: 'Image',
      width: 100,
      renderCell: (row: Banner) => (
        <Box
          sx={{
            width: 80,
            height: 50,
            borderRadius: 1,
            overflow: 'hidden',
            bgcolor: 'background.default',
          }}
        >
          <img
            src={row.image}
            alt={row.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Box>
      ),
    },
    {
      field: 'title',
      headerName: 'Title',
      width: 200,
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 250,
      renderCell: (row: Banner) => (
        <Typography
          variant="body2"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {row.description}
        </Typography>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
    },
    {
      field: 'startDate',
      headerName: 'Start Date',
      width: 150,
      renderCell: (row: Banner) => new Date(row.startDate).toLocaleDateString(),
    },
    {
      field: 'endDate',
      headerName: 'End Date',
      width: 150,
      renderCell: (row: Banner) => new Date(row.endDate).toLocaleDateString(),
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 0.5,
            fontSize: { xs: '1.75rem', sm: '2.125rem' },
          }}
        >
          Marketing Banners
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage promotional banners and campaigns
        </Typography>
      </Box>

      {/* Toolbar */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
          mb: 3,
          p: 2,
          borderRadius: 2,
          bgcolor: 'background.paper',
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        {/* Search */}
        <TextField
          placeholder="Search banners..."
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flex: 1, minWidth: 200 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        {/* Status Filter */}
        <ToggleButtonGroup
          value={statusFilter}
          exclusive
          onChange={(_, value) => value && setStatusFilter(value)}
          size="small"
          sx={{ flexShrink: 0 }}
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="active">Active</ToggleButton>
          <ToggleButton value="scheduled">Scheduled</ToggleButton>
          <ToggleButton value="expired">Expired</ToggleButton>
        </ToggleButtonGroup>

        {/* View Mode Toggle */}
        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(_, value) => value && setViewMode(value)}
          size="small"
          sx={{ flexShrink: 0 }}
        >
          <ToggleButton value="grid">
            <GridViewIcon />
          </ToggleButton>
          <ToggleButton value="table">
            <ListViewIcon />
          </ToggleButton>
        </ToggleButtonGroup>

        {/* Add Button */}
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddNew}
          sx={{ flexShrink: 0 }}
        >
          Add Banner
        </Button>
      </Box>

      {/* Content */}
      {viewMode === 'grid' ? (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 3,
          }}
        >
          {filteredBanners.map((banner) => (
            <BannerCard
              key={banner.id}
              banner={banner}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onPreview={handlePreview}
            />
          ))}
        </Box>
      ) : (
        <CustomDataTable
          columns={tableColumns}
          data={filteredBanners}
          onEdit={handleEdit}
          onDelete={handleDelete}
          itemsPerPage={10}
        />
      )}

      {/* Empty State */}
      {filteredBanners.length === 0 && (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
            px: 2,
          }}
        >
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No banners found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {searchQuery || statusFilter !== 'all'
              ? 'Try adjusting your filters'
              : 'Get started by creating your first banner'}
          </Typography>
          {!searchQuery && statusFilter === 'all' && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddNew}>
              Add Your First Banner
            </Button>
          )}
        </Box>
      )}

      {/* Banner Form Dialog */}
      <BannerForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSave}
        initialData={editingBanner}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteConfirmOpen}
        title="Delete Banner"
        message="Are you sure you want to delete this banner? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirmOpen(false)}
        type="error"
      />

      {/* Preview Dialog */}
      <Dialog
        open={!!previewBanner}
        onClose={() => setPreviewBanner(null)}
        maxWidth="md"
        fullWidth
      >
        {previewBanner && (
          <>
            <DialogTitle>Banner Preview</DialogTitle>
            <DialogContent>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '40%',
                  borderRadius: 2,
                  overflow: 'hidden',
                  mb: 2,
                }}
              >
                <img
                  src={previewBanner.image}
                  alt={previewBanner.title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>
              <Typography variant="h6" gutterBottom>
                {previewBanner.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {previewBanner.description}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setPreviewBanner(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
