'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { QRAlert } from '@/app/lib/qrAlerts';

interface ResolveDialogProps {
  open: boolean;
  onClose: () => void;
  alert: QRAlert | null;
  onResolve: (alertId: string, data: ResolveData) => void;
}

export interface ResolveData {
  resolutionNote: string;
  returnedToOwner: boolean;
  contactedScanner: boolean;
}

const ResolveDialog: React.FC<ResolveDialogProps> = ({
  open,
  onClose,
  alert,
  onResolve,
}) => {
  const [resolutionNote, setResolutionNote] = useState('');
  const [returnedToOwner, setReturnedToOwner] = useState(false);
  const [contactedScanner, setContactedScanner] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    if (!loading) {
      setResolutionNote('');
      setReturnedToOwner(false);
      setContactedScanner(false);
      onClose();
    }
  };

  const handleResolve = async () => {
    if (!alert || !resolutionNote.trim()) return;

    setLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    onResolve(alert.id, {
      resolutionNote,
      returnedToOwner,
      contactedScanner,
    });

    setLoading(false);
    handleClose();
  };

  if (!alert) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CheckCircleIcon color="success" />
          <Typography variant="h6" component="span">
            Resolve QR Alert
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Alert ID: {alert.qrCode}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          You are about to mark this alert as resolved. Please provide details about the resolution.
        </Alert>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {/* Resolution Note */}
          <TextField
            label="Resolution Note"
            multiline
            rows={4}
            value={resolutionNote}
            onChange={(e) => setResolutionNote(e.target.value)}
            placeholder="Describe how the alert was resolved..."
            required
            fullWidth
            helperText="Required: Explain what action was taken"
          />

          {/* Checkboxes */}
          <Box
            sx={{
              p: 2,
              bgcolor: 'action.hover',
              borderRadius: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              Resolution Details
            </Typography>
            
            <FormControlLabel
              control={
                <Checkbox
                  checked={returnedToOwner}
                  onChange={(e) => setReturnedToOwner(e.target.checked)}
                  color="success"
                />
              }
              label={
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Item Returned to Owner
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Confirm that the item was successfully returned
                  </Typography>
                </Box>
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={contactedScanner}
                  onChange={(e) => setContactedScanner(e.target.checked)}
                  color="success"
                />
              }
              label={
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    Contacted Scanner
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Confirm that you contacted the person who scanned the QR code
                  </Typography>
                </Box>
              }
            />
          </Box>

          {/* Owner Info */}
          <Box
            sx={{
              p: 2,
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 1,
            }}
          >
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Owner Information
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              <strong>Name:</strong> {alert.ownerName}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              <strong>Phone:</strong> {alert.ownerPhone}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Item:</strong> {alert.itemDescription}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2.5, pt: 2 }}>
        <Button
          onClick={handleClose}
          disabled={loading}
          variant="outlined"
        >
          Cancel
        </Button>
        <Button
          onClick={handleResolve}
          disabled={!resolutionNote.trim() || loading}
          variant="contained"
          color="success"
          startIcon={<CheckCircleIcon />}
        >
          {loading ? 'Resolving...' : 'Mark as Resolved'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ResolveDialog;
