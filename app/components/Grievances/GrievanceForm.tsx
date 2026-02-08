'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Chip,
  Autocomplete,
} from '@mui/material';
import {
  Close as CloseIcon,
  AttachFile as AttachFileIcon,
} from '@mui/icons-material';
import type { GrievanceFormData, GrievanceCategory, GrievancePriority, SubmitterType } from '@/app/types';
import { mockUsersPartners } from '@/app/lib/grievances';

interface GrievanceFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: GrievanceFormData) => void;
}

export default function GrievanceForm({ open, onClose, onSubmit }: GrievanceFormProps) {
  const [formData, setFormData] = useState<Partial<GrievanceFormData>>({
    category: 'technical',
    priority: 'medium',
    subject: '',
    description: '',
  });
  const [selectedSubmitter, setSelectedSubmitter] = useState<any>(null);
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleSubmit = () => {
    if (!selectedSubmitter || !formData.subject || !formData.description) {
      alert('Please fill all required fields');
      return;
    }

    const data: GrievanceFormData = {
      submitterId: selectedSubmitter.id,
      submitterType: selectedSubmitter.type,
      category: formData.category as GrievanceCategory,
      priority: formData.priority as GrievancePriority,
      subject: formData.subject,
      description: formData.description,
      attachments,
    };

    onSubmit(data);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      category: 'technical',
      priority: 'medium',
      subject: '',
      description: '',
    });
    setSelectedSubmitter(null);
    setAttachments([]);
    onClose();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setAttachments([...attachments, ...Array.from(event.target.files)]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index));
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={600}>
            Create New Grievance
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Select User/Partner */}
          <Autocomplete
            options={mockUsersPartners}
            getOptionLabel={(option) => option.name}
            value={selectedSubmitter}
            onChange={(_, newValue) => setSelectedSubmitter(newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select User/Partner *"
                placeholder="Search by name..."
              />
            )}
            renderOption={(props, option) => (
              <li {...props}>
                <Box>
                  <Typography variant="body2">{option.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {option.type === 'user' ? 'User' : 'Partner'}
                  </Typography>
                </Box>
              </li>
            )}
          />

          {/* Category */}
          <FormControl fullWidth>
            <InputLabel>Category *</InputLabel>
            <Select
              value={formData.category}
              label="Category *"
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value as GrievanceCategory })
              }
            >
              <MenuItem value="technical">Technical</MenuItem>
              <MenuItem value="billing">Billing</MenuItem>
              <MenuItem value="emergency_issue">Emergency Issue</MenuItem>
              <MenuItem value="partner_issue">Partner Issue</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>

          {/* Priority */}
          <FormControl fullWidth>
            <InputLabel>Priority *</InputLabel>
            <Select
              value={formData.priority}
              label="Priority *"
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value as GrievancePriority })
              }
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="critical">Critical</MenuItem>
            </Select>
          </FormControl>

          {/* Subject */}
          <TextField
            label="Subject *"
            fullWidth
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            placeholder="Brief description of the issue"
          />

          {/* Description */}
          <TextField
            label="Description *"
            fullWidth
            multiline
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Provide detailed information about the grievance..."
          />

          {/* Attachments */}
          <Box>
            <Button
              variant="outlined"
              component="label"
              startIcon={<AttachFileIcon />}
              sx={{ textTransform: 'none' }}
            >
              Attach Files
              <input
                type="file"
                hidden
                multiple
                onChange={handleFileChange}
                accept="image/*,.pdf,.doc,.docx"
              />
            </Button>
            {attachments.length > 0 && (
              <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {attachments.map((file, index) => (
                  <Chip
                    key={index}
                    label={file.name}
                    onDelete={() => handleRemoveFile(index)}
                    size="small"
                  />
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{ textTransform: 'none' }}
          disabled={!selectedSubmitter || !formData.subject || !formData.description}
        >
          Create Grievance
        </Button>
      </DialogActions>
    </Dialog>
  );
}
