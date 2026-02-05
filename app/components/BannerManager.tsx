'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  Button,
  IconButton,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
  TablePagination,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';

const BANNER_TYPES = [
  'Awareness',
  'Emergency Info',
  'Insurance / Blood Bank Promo',
];

interface Banner {
  id: string;
  title: string;
  type: string;
  image: string;
  description?: string;
  subCategory?: string;
  videoUrl?: string;
  redirectLink?: string;
}

const emptyBanner: Banner = {
  id: '',
  title: '',
  type: BANNER_TYPES[0],
  image: '',
  description: '',
  subCategory: '',
  videoUrl: '',
  redirectLink: '',
};

export default function BannerManager() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState<Banner>(emptyBanner);
  const [errors, setErrors] = useState({
    title: false,
    type: false,
    image: false,
  });

  // 🔹 Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  /* ---------------- Handlers ---------------- */

  const handleAdd = () => {
    setCurrent({ ...emptyBanner, id: `banner-${Date.now()}` });
    setErrors({ title: false, type: false, image: false });
    setEditing(true);
  };

  const handleEdit = (banner: Banner) => {
    setCurrent(banner);
    setErrors({ title: false, type: false, image: false });
    setEditing(true);
  };

  const handleDelete = (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
  };

  const validate = () => {
    const newErrors = {
      title: !current.title.trim(),
      type: !current.type,
      image: !current.image,
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleSave = () => {
    if (!validate()) return;

    setBanners((prev) => {
      const exists = prev.find((b) => b.id === current.id);
      if (exists) {
        return prev.map((b) => (b.id === current.id ? current : b));
      }
      return [...prev, current];
    });

    setEditing(false);
    setCurrent(emptyBanner);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrent({ ...current, [e.target.name]: e.target.value });
  };

  const handleTypeChange = (e: SelectChangeEvent) => {
    setCurrent({ ...current, type: e.target.value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCurrent({ ...current, image: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  // 🔹 Paginated banners
  const paginatedBanners = banners.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  /* ---------------- UI ---------------- */

  return (
    <Card sx={{ p: 3, borderRadius: 2, border: '1px solid #E5E7EB' }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h6" fontWeight={700}>
          Banner Management
        </Typography>
        <Button
          variant="contained"
          startIcon={editing ? <CloseIcon /> : <AddIcon />}
          onClick={editing ? () => setEditing(false) : handleAdd}
          size="small"
        >
          {editing ? 'Close' : 'Add Banner'}
        </Button>
      </Box>

      {/* Add / Edit Form */}
      {editing && (
        <Box mb={3} sx={{ display: 'grid', gap: 2 }}>
          <TextField
            label="Banner Title"
            name="title"
            value={current.title}
            onChange={handleTextChange}
            size="small"
            error={errors.title}
            helperText={errors.title ? 'Title is required' : ''}
          />

          <FormControl size="small" error={errors.type}>
            <InputLabel>Banner Type</InputLabel>
            <Select value={current.type} label="Banner Type" onChange={handleTypeChange}>
              {BANNER_TYPES.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
            {errors.type && <FormHelperText>Type is required</FormHelperText>}
          </FormControl>

          <TextField
            label="Sub Category (Optional)"
            name="subCategory"
            value={current.subCategory}
            onChange={handleTextChange}
            size="small"
          />

          <TextField
            label="Image Description (Optional)"
            name="description"
            value={current.description}
            onChange={handleTextChange}
            size="small"
            multiline
            rows={2}
          />

          <TextField
            label="Video URL (Optional)"
            name="videoUrl"
            value={current.videoUrl}
            onChange={handleTextChange}
            size="small"
          />

          <TextField
            label="Redirect Link (Optional)"
            name="redirectLink"
            value={current.redirectLink}
            onChange={handleTextChange}
            size="small"
          />

          <Button variant="outlined" component="label">
            Upload Banner Image
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </Button>

          {current.image && (
            <img
              src={current.image}
              alt="preview"
              style={{ width: '100%', maxHeight: 150, objectFit: 'cover' }}
            />
          )}

          <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>
            Save Banner
          </Button>
        </Box>
      )}

      {/* Column Headers */}
      {banners.length > 0 && !editing && (
        <Card
          sx={{
            p: 1.5,
            mb: 1,
            background: '#F9FAFB',
            border: '1px solid #E5E7EB',
            display: 'grid',
            gridTemplateColumns: '120px 1fr 1fr 1fr 1fr 1fr 2fr 120px',
            fontWeight: 600,
          }}
        >
          <Box>Image</Box>
          <Box>Title</Box>
          <Box>Type</Box>
          <Box>Sub Category</Box>
          <Box>Video</Box>
          <Box>Redirect</Box>
          <Box>Description</Box>
          <Box>Actions</Box>
        </Card>
      )}

      {/* Banner List */}
      {paginatedBanners.map((banner) => (
        <Card
          key={banner.id}
          sx={{
            p: 1.5,
            mb: 1,
            border: '1px solid #E5E7EB',
            display: 'grid',
            gridTemplateColumns: '120px 1fr 1fr 1fr 1fr 1fr 2fr 120px',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Box sx={{ width: 100, height: 60, overflow: 'hidden' }}>
            <img
              src={banner.image}
              alt={banner.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Box>

          <Typography fontWeight={600}>{banner.title}</Typography>
          <Typography>{banner.type}</Typography>
          <Typography>{banner.subCategory || '-'}</Typography>
          <Typography>{banner.videoUrl ? 'Yes' : '-'}</Typography>
          <Typography noWrap>{banner.redirectLink || '-'}</Typography>
          <Typography noWrap>{banner.description || '-'}</Typography>

          <Box>
            <IconButton onClick={() => handleEdit(banner)}>
              <EditIcon />
            </IconButton>
            <IconButton onClick={() => handleDelete(banner.id)}>
              <DeleteIcon />
            </IconButton>
          </Box>
        </Card>
      ))}

      {/* Pagination */}
      {banners.length > 0 && !editing && (
        <TablePagination
          component="div"
          count={banners.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10]}
        />
      )}

      {banners.length === 0 && !editing && (
        <Typography variant="body2" color="text.secondary">
          No banners added yet.
        </Typography>
      )}
    </Card>
  );
}
