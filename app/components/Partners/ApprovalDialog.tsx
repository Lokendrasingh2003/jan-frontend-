'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  TextField,
  Chip,
  Divider,
  FormControlLabel,
  Checkbox,
  Alert,
  Stack,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import { Partner, getPartnerTypeLabel } from '@/app/lib/partners';

interface ApprovalDialogProps {
  open: boolean;
  onClose: () => void;
  partner: Partner | null;
  onApprove: (partner: Partner, sendWelcomeEmail: boolean) => void;
  onReject: (partner: Partner, reason: string) => void;
}

function InfoRow({ label, value, icon }: { label: string; value: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
      {icon && <Box sx={{ mr: 1.5, color: 'text.secondary' }}>{icon}</Box>}
      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function ApprovalDialog({ open, onClose, partner, onApprove, onReject }: ApprovalDialogProps) {
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [sendWelcomeEmail, setSendWelcomeEmail] = useState(true);
  const [error, setError] = useState('');

  const handleClose = () => {
    setAction(null);
    setRejectionReason('');
    setSendWelcomeEmail(true);
    setError('');
    onClose();
  };

  const handleApprove = () => {
    if (!partner) return;
    onApprove(partner, sendWelcomeEmail);
    handleClose();
  };

  const handleReject = () => {
    if (!partner) return;
    if (!rejectionReason.trim()) {
      setError('Please provide a reason for rejection');
      return;
    }
    onReject(partner, rejectionReason);
    handleClose();
  };

  if (!partner) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Partner Approval</Typography>
          <Chip label={getPartnerTypeLabel(partner.type)} color="primary" size="small" />
        </Box>
      </DialogTitle>

      <Divider />

      <DialogContent>
        <Box sx={{ py: 2 }}>
          {!action ? (
            <>
              {/* Partner Summary */}
              <Alert severity="info" sx={{ mb: 3 }}>
                Review the partner details carefully before approving or rejecting the application.
              </Alert>

              <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                Partner Information
              <Stack spacing={2}>
                <InfoRow label="Partner ID" value={partner.id} />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="Full Name" value={partner.name} icon={<BusinessIcon fontSize="small" />} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="Email" value={partner.email} icon={<EmailIcon fontSize="small" />} />
                  </Box>
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="Phone" value={partner.phone} icon={<PhoneIcon fontSize="small" />} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="Company" value={partner.companyName} icon={<BusinessIcon fontSize="small" />} />
                  </Box>
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="GST Number" value={partner.gstNumber} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="Commission Rate" value={`${partner.commissionRate}%`} />
                  </Box>
                </Stack>
              </Stack>

              <Divider sx={{ my: 3 }} />

              <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                Territory Details
              </Typography>

              <Stack spacing={2}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <InfoRow label="State" value={partner.state} icon={<LocationIcon fontSize="small" />} />
                  </Box>
                  {partner.district && (
                    <Box sx={{ flex: 1 }}>
                      <InfoRow label="District" value={partner.district} icon={<LocationIcon fontSize="small" />} />
                    </Box>
                  )}
                </Stack>
                <InfoRow label="Address" value={partner.address} />
              </Stack>

              <Divider sx={{ my: 3 }} />
                Document Status
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip
                  label="ID Proof"
                  color={partner.documents.idProof ? 'success' : 'default'}
                  size="small"
                  icon={partner.documents.idProof ? <CheckCircleIcon /> : undefined}
                />
                <Chip
                  label="Address Proof"
                  color={partner.documents.addressProof ? 'success' : 'default'}
                  size="small"
                  icon={partner.documents.addressProof ? <CheckCircleIcon /> : undefined}
                />
                <Chip
                  label="Agreement"
                  color={partner.documents.agreement ? 'success' : 'default'}
                  size="small"
                  icon={partner.documents.agreement ? <CheckCircleIcon /> : undefined}
                />
              </Box>

              {(!partner.documents.idProof || !partner.documents.addressProof || !partner.documents.agreement) && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  Some documents are missing. Please verify before approving.
                </Alert>
              )}
            </>
          ) : action === 'approve' ? (
            <>
              <Alert severity="success" sx={{ mb: 3 }}>
                You are about to approve this partner application.
              </Alert>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                The partner will be granted access to the system and can start their operations immediately after
                approval.
              </Typography>

              <FormControlLabel
                control={
                  <Checkbox checked={sendWelcomeEmail} onChange={(e) => setSendWelcomeEmail(e.target.checked)} />
                }
                label="Send welcome email with login credentials"
              />

              <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Partner Summary
                </Typography>
                <Typography variant="body2">
                  <strong>Name:</strong> {partner.name}
                </Typography>
                <Typography variant="body2">
                  <strong>Type:</strong> {getPartnerTypeLabel(partner.type)}
                </Typography>
                <Typography variant="body2">
                  <strong>Territory:</strong> {partner.state}
                  {partner.district && ` - ${partner.district}`}
                </Typography>
                <Typography variant="body2">
                  <strong>Commission:</strong> {partner.commissionRate}%
                </Typography>
              </Box>
            </>
          ) : (
            <>
              <Alert severity="error" sx={{ mb: 3 }}>
                You are about to reject this partner application.
              </Alert>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Please provide a clear reason for rejection. This will be communicated to the applicant.
              </Typography>

              <TextField
                fullWidth
                multiline
                rows={4}
                label="Rejection Reason"
                value={rejectionReason}
                onChange={(e) => {
                  setRejectionReason(e.target.value);
                  setError('');
                }}
                error={!!error}
                helperText={error}
                placeholder="e.g., Incomplete documentation, Territory already assigned, Invalid GST number..."
                required
              />

              <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Application to Reject
                </Typography>
                <Typography variant="body2">
                  <strong>Partner ID:</strong> {partner.id}
                </Typography>
                <Typography variant="body2">
                  <strong>Name:</strong> {partner.name}
                </Typography>
                <Typography variant="body2">
                  <strong>Email:</strong> {partner.email}
                </Typography>
              </Box>
            </>
          )}
        </Box>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ px: 3, py: 2 }}>
        {!action ? (
          <>
            <Button onClick={handleClose}>Cancel</Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<CancelIcon />}
              onClick={() => setAction('reject')}
            >
              Reject
            </Button>
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckCircleIcon />}
              onClick={() => setAction('approve')}
            >
              Approve
            </Button>
          </>
        ) : action === 'approve' ? (
          <>
            <Button onClick={() => setAction(null)}>Back</Button>
            <Button variant="contained" color="success" onClick={handleApprove}>
              Confirm Approval
            </Button>
          </>
        ) : (
          <>
            <Button onClick={() => setAction(null)}>Back</Button>
            <Button variant="contained" color="error" onClick={handleReject}>
              Confirm Rejection
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
