'use client';

import React, { useMemo, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Chip,
  Divider,
  TextField,
  IconButton,
} from '@mui/material';
import {
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Receipt as ReceiptIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import {
  Transaction,
  formatCurrency,
  getPaymentTypeLabel,
  getPaymentTypeColor,
  getStatusColor,
} from '@/app/lib/payments';
import { formatDateTimeClient, useIsClient } from '@/app/utils/clientDate';

interface TransactionDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  transaction: Transaction | null;
  onApprove?: (transaction: Transaction) => void;
  onReject?: (transaction: Transaction, reason: string) => void;
  onMarkAsPaid?: (transaction: Transaction, paymentMethod: string, referenceId: string) => void;
}

// InfoRow component defined outside
const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body2" sx={{ fontWeight: 600 }}>
      {value}
    </Typography>
  </Box>
);

export default function TransactionDetailsDialog({
  open,
  onClose,
  transaction,
  onApprove,
  onReject,
  onMarkAsPaid,
}: TransactionDetailsDialogProps) {
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const isClient = useIsClient();

  const formattedTransactionDate = useMemo(() => {
    if (!transaction || !isClient) return '-';
    return formatDateTimeClient(transaction.date);
  }, [transaction, isClient]);

  const handleApprove = () => {
    if (onApprove && transaction) {
      onApprove(transaction);
      onClose();
    }
  };

  const handleReject = () => {
    if (onReject && transaction && rejectionReason.trim()) {
      onReject(transaction, rejectionReason);
      setRejectionReason('');
      setShowRejectForm(false);
      onClose();
    }
  };

  const handleMarkAsPaid = () => {
    if (onMarkAsPaid && transaction && paymentMethod.trim() && referenceId.trim()) {
      onMarkAsPaid(transaction, paymentMethod, referenceId);
      setPaymentMethod('');
      setReferenceId('');
      setShowPaymentForm(false);
      onClose();
    }
  };

  const handleDownloadReceipt = () => {
    alert('Receipt download - To be implemented');
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Transaction Details
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      {transaction && (
        <>
          <DialogContent dividers>
        {/* Transaction Info */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
            Transaction Information
          </Typography>
          <InfoRow label="Transaction ID" value={transaction.id} />
          <InfoRow
            label="Type"
            value={
              <Chip
                label={getPaymentTypeLabel(transaction.type)}
                color={getPaymentTypeColor(transaction.type)}
                size="small"
              />
            }
          />
          <InfoRow
            label="Amount"
            value={
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 700,
                  color: transaction.transactionType === 'credit' ? 'success.main' : 'error.main',
                }}
              >
                {transaction.transactionType === 'credit' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </Typography>
            }
          />
          <InfoRow
            label="Status"
            value={
              <Chip
                label={transaction.status.toUpperCase()}
                color={getStatusColor(transaction.status)}
                size="small"
              />
            }
          />
          <InfoRow
            label="Date"
              value={formattedTransactionDate}
          />
          <InfoRow label="Description" value={transaction.description} />
          {transaction.paymentMethod && (
            <InfoRow label="Payment Method" value={transaction.paymentMethod} />
          )}
          {transaction.referenceId && <InfoRow label="Reference ID" value={transaction.referenceId} />}
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Payer/Payee Info */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
            {transaction.transactionType === 'credit' ? 'Payee' : 'Payer'} Information
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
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
              <PersonIcon sx={{ color: 'primary.main' }} />
            </Box>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {transaction.partnerName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ID: {transaction.partnerId}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Commission Breakdown */}
        {transaction.commission && (
          <>
            <Divider sx={{ my: 3 }} />
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                Commission Breakdown
              </Typography>
              <InfoRow label="Base Amount" value={formatCurrency(transaction.commission.baseAmount)} />
              <InfoRow label="Commission Rate" value={`${transaction.commission.commissionRate}%`} />
              <InfoRow
                label="Commission Amount"
                value={formatCurrency(transaction.commission.commissionAmount)}
              />
              <InfoRow
                label="Final Amount"
                value={
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'success.main' }}>
                    {formatCurrency(transaction.commission.finalAmount)}
                  </Typography>
                }
              />
            </Box>
          </>
        )}

        {/* Referral Details */}
        {transaction.referral && (
          <>
            <Divider sx={{ my: 3 }} />
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
                Referral Details
              </Typography>
              <InfoRow label="Referrer" value={transaction.referral.referrerName} />
              <InfoRow label="Referrer ID" value={transaction.referral.referrerId} />
              <InfoRow label="Referred User" value={transaction.referral.referredUserName} />
              <InfoRow label="Referred User ID" value={transaction.referral.referredUserId} />
              <InfoRow label="Tier" value={`Level ${transaction.referral.tier}`} />
              <InfoRow label="Bonus Amount" value={formatCurrency(transaction.referral.bonusAmount)} />
            </Box>
          </>
        )}

        <Divider sx={{ my: 3 }} />

        {/* Status History */}
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}>
            Status History
          </Typography>
          <Box sx={{ pl: 2, borderLeft: '2px solid', borderColor: 'divider' }}>
            {transaction.statusHistory.map((history) => (
              <Box key={history.id} sx={{ mb: 2, position: 'relative' }}>
                <Box
                  sx={{
                    position: 'absolute',
                    left: -11,
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    bgcolor: `${getStatusColor(history.status)}.main`,
                    border: '3px solid',
                    borderColor: 'background.paper',
                  }}
                />
                <Box sx={{ pl: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {history.status.toUpperCase()}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {isClient ? formatDateTimeClient(history.timestamp) : '-'}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary" display="block">
                    {history.note}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    by {history.updatedBy}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Rejection Form */}
        {showRejectForm && (
          <Box sx={{ mt: 3 }}>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'error.main' }}>
              Rejection Reason
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Enter reason for rejection..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              required
            />
          </Box>
        )}

        {/* Payment Form */}
        {showPaymentForm && (
          <Box sx={{ mt: 3 }}>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'success.main' }}>
              Payment Details
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                fullWidth
                label="Payment Method"
                placeholder="e.g., UPI, Bank Transfer"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                required
              />
              <TextField
                fullWidth
                label="Reference/Transaction ID"
                placeholder="e.g., UPI123456789"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                required
              />
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        {transaction.status === 'paid' && (
          <Button startIcon={<ReceiptIcon />} onClick={handleDownloadReceipt} variant="outlined">
            Download Receipt
          </Button>
        )}

        {!showRejectForm && !showPaymentForm && (
          <>
            {transaction.status === 'pending' && onApprove && (
              <Button
                startIcon={<CheckCircleIcon />}
                onClick={handleApprove}
                variant="contained"
                color="success"
              >
                Approve
              </Button>
            )}

            {(transaction.status === 'pending' || transaction.status === 'approved') && onReject && (
              <Button
                startIcon={<CancelIcon />}
                onClick={() => setShowRejectForm(true)}
                variant="outlined"
                color="error"
              >
                Reject
              </Button>
            )}

            {transaction.status === 'approved' && onMarkAsPaid && (
              <Button
                startIcon={<CheckCircleIcon />}
                onClick={() => setShowPaymentForm(true)}
                variant="contained"
                color="primary"
              >
                Mark as Paid
              </Button>
            )}
          </>
        )}

        {showRejectForm && (
          <>
            <Button onClick={() => setShowRejectForm(false)}>Cancel</Button>
            <Button
              onClick={handleReject}
              variant="contained"
              color="error"
              disabled={!rejectionReason.trim()}
            >
              Confirm Rejection
            </Button>
          </>
        )}

        {showPaymentForm && (
          <>
            <Button onClick={() => setShowPaymentForm(false)}>Cancel</Button>
            <Button
              onClick={handleMarkAsPaid}
              variant="contained"
              color="success"
              disabled={!paymentMethod.trim() || !referenceId.trim()}
            >
              Confirm Payment
            </Button>
          </>
        )}

        <Button onClick={onClose}>Close</Button>
      </DialogActions>
        </>
      )}
    </Dialog>
  );
}
