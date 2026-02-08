'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Box,
  Typography,
  Avatar,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { mockAdmins } from '@/app/lib/grievances';

interface AssignDialogProps {
  open: boolean;
  ticketId: string;
  onClose: () => void;
  onAssign: (assigneeId: string, note?: string) => void;
}

export default function AssignDialog({ open, ticketId, onClose, onAssign }: AssignDialogProps) {
  const [assigneeId, setAssigneeId] = useState('');
  const [note, setNote] = useState('');

  const handleAssign = () => {
    if (!assigneeId) {
      alert('Please select an assignee');
      return;
    }
    onAssign(assigneeId, note);
    handleClose();
  };

  const handleClose = () => {
    setAssigneeId('');
    setNote('');
    onClose();
  };

  const selectedAdmin = mockAdmins.find((admin) => admin.id === assigneeId);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={600}>
            Assign Ticket
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Ticket ID: {ticketId}
        </Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Select Assignee */}
          <FormControl fullWidth>
            <InputLabel>Select Assignee *</InputLabel>
            <Select
              value={assigneeId}
              label="Select Assignee *"
              onChange={(e) => setAssigneeId(e.target.value)}
            >
              {mockAdmins.map((admin) => (
                <MenuItem key={admin.id} value={admin.id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ width: 32, height: 32, bgcolor: '#1976D2' }}>
                      {admin.name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {admin.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {admin.department}
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Selected Admin Preview */}
          {selectedAdmin && (
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: '#F5F5F5',
                border: '1px solid #E0E0E0',
              }}
            >
              <Typography variant="caption" color="text.secondary" gutterBottom>
                Assigning to:
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
                <Avatar sx={{ width: 40, height: 40, bgcolor: '#1976D2' }}>
                  {selectedAdmin.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="body1" fontWeight={600}>
                    {selectedAdmin.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedAdmin.email}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {selectedAdmin.department}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}

          {/* Optional Note */}
          <TextField
            label="Add Note (Optional)"
            fullWidth
            multiline
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add any special instructions or context for the assignee..."
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleAssign}
          disabled={!assigneeId}
          sx={{ textTransform: 'none' }}
        >
          Assign Ticket
        </Button>
      </DialogActions>
    </Dialog>
  );
}
