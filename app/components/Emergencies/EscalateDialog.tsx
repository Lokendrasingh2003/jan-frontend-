'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  Typography,
  Alert,
  Chip,
  CircularProgress,
} from '@mui/material';
import {
  Warning as WarningIcon,
  TrendingUp as EscalateIcon,
} from '@mui/icons-material';
import { Emergency, EmergencyPriority, getEmergencyTypeLabel } from '@/app/lib/emergencies';

interface EscalateDialogProps {
  open: boolean;
  emergency: Emergency | null;
  onClose: () => void;
  onEscalate: (emergencyId: string, data: EscalationData) => void;
}

export interface EscalationData {
  reason: string;
  escalateTo: string;
  priority: EmergencyPriority;
  notes: string;
}

const EscalateDialog: React.FC<EscalateDialogProps> = ({
  open,
  emergency,
  onClose,
  onEscalate,
}) => {
  const [reason, setReason] = useState('');
  const [escalateTo, setEscalateTo] = useState('');
  const [priority, setPriority] = useState<EmergencyPriority>('high');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleClose = () => {
    if (!loading) {
      setReason('');
      setEscalateTo('');
      setPriority('high');
      setNotes('');
      setShowConfirmation(false);
      onClose();
    }
  };

  const handleSubmit = () => {
    if (!reason || !escalateTo) return;
    setShowConfirmation(true);
  };

  const handleConfirm = async () => {
    if (!emergency) return;

    setLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    onEscalate(emergency.id, {
      reason,
      escalateTo,
      priority,
      notes,
    });

    setLoading(false);
    handleClose();
  };

  const escalationOptions = [
    { value: 'district_admin', label: 'District Administrator' },
    { value: 'state_admin', label: 'State Administrator' },
    { value: 'medical_team', label: 'Senior Medical Team' },
    { value: 'police_chief', label: 'Police Chief' },
    { value: 'fire_chief', label: 'Fire Chief' },
    { value: 'disaster_mgmt', label: 'Disaster Management Authority' },
  ];

  const reasonOptions = [
    'Multiple casualties reported',
    'Requires specialized equipment',
    'Need additional manpower',
    'Situation worsening rapidly',
    'Location difficult to access',
    'Requires coordination with multiple agencies',
    'Resource shortage at local level',
    'High-profile case requiring senior oversight',
    'Other (specify in notes)',
  ];

  const isValid = reason && escalateTo;

  if (!emergency) return null;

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
          <WarningIcon color="warning" />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Escalate Emergency
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Escalate this emergency to higher authorities
        </Typography>
      </DialogTitle>

      <DialogContent>
        {/* Emergency Info */}
        <Box
          sx={{
            p: 2,
            mb: 3,
            bgcolor: 'error.lighter',
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'error.light',
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
            {emergency.id}
          </Typography>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
            {getEmergencyTypeLabel(emergency.type)}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {emergency.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Chip
              label={emergency.status.toUpperCase()}
              size="small"
              color="error"
              sx={{ height: 20, fontSize: '0.65rem' }}
            />
            <Chip
              label={`Priority: ${emergency.priority.toUpperCase()}`}
              size="small"
              variant="outlined"
              sx={{ height: 20, fontSize: '0.65rem' }}
            />
          </Box>
        </Box>

        {!showConfirmation ? (
          <>
            {/* Reason */}
            <TextField
              select
              fullWidth
              label="Reason for Escalation *"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              sx={{ mb: 2 }}
              helperText="Select the primary reason for escalation"
            >
              {reasonOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>

            {/* Escalate To */}
            <TextField
              select
              fullWidth
              label="Escalate To *"
              value={escalateTo}
              onChange={(e) => setEscalateTo(e.target.value)}
              sx={{ mb: 2 }}
              helperText="Select the authority to escalate to"
            >
              {escalationOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>

            {/* Priority */}
            <TextField
              select
              fullWidth
              label="Updated Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as EmergencyPriority)}
              sx={{ mb: 2 }}
              helperText="Set the priority level after escalation"
            >
              <MenuItem value="critical">Critical</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="low">Low</MenuItem>
            </TextField>

            {/* Additional Notes */}
            <TextField
              fullWidth
              label="Additional Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              multiline
              rows={3}
              placeholder="Provide any additional context or instructions..."
              helperText="Optional: Add any relevant details for the escalation"
            />
          </>
        ) : (
          <Alert
            severity="warning"
            icon={<EscalateIcon />}
            sx={{ mb: 2 }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
              Confirm Escalation
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              You are about to escalate this emergency:
            </Typography>
            <Box sx={{ pl: 2, mb: 1 }}>
              <Typography variant="body2">
                • <strong>Reason:</strong> {reason}
              </Typography>
              <Typography variant="body2">
                • <strong>Escalate To:</strong>{' '}
                {escalationOptions.find((o) => o.value === escalateTo)?.label}
              </Typography>
              <Typography variant="body2">
                • <strong>Priority:</strong> {priority.toUpperCase()}
              </Typography>
              {notes && (
                <Typography variant="body2">
                  • <strong>Notes:</strong> {notes}
                </Typography>
              )}
            </Box>
            <Typography variant="body2" color="text.secondary">
              This action will notify the selected authority and update the emergency status.
            </Typography>
          </Alert>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        {!showConfirmation ? (
          <>
            <Button onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={handleSubmit}
              disabled={!isValid || loading}
              startIcon={<EscalateIcon />}
            >
              Escalate
            </Button>
          </>
        ) : (
          <>
            <Button onClick={() => setShowConfirmation(false)} disabled={loading}>
              Back
            </Button>
            <Button
              variant="contained"
              color="warning"
              onClick={handleConfirm}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={16} /> : <EscalateIcon />}
            >
              {loading ? 'Escalating...' : 'Confirm Escalation'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default EscalateDialog;
