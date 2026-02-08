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
  MenuItem,
  Alert,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
  IconButton,
} from '@mui/material';
import {
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  Payment as PaymentIcon,
} from '@mui/icons-material';
import {
  Transaction,
  formatCurrency,
  getPaymentTypeLabel,
  getPaymentTypeColor,
} from '@/app/lib/payments';

interface PaymentApprovalDialogProps {
  open: boolean;
  onClose: () => void;
  transactions: Transaction[];
  onProcess: (transactions: Transaction[], paymentMethod: string, referenceId: string) => void;
}

const paymentMethods = [
  { value: 'UPI', label: 'UPI' },
  { value: 'Bank Transfer', label: 'Bank Transfer (NEFT/RTGS/IMPS)' },
  { value: 'Cheque', label: 'Cheque' },
  { value: 'Cash', label: 'Cash' },
  { value: 'Other', label: 'Other' },
];

export default function PaymentApprovalDialog({
  open,
  onClose,
  transactions,
  onProcess,
}: PaymentApprovalDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const totalAmount = transactions?.reduce((sum, txn) => sum + txn.amount, 0) || 0;
  const transactionCount = transactions?.length || 0;

  const handleProcess = () => {
    if (paymentMethod && referenceId.trim()) {
      setShowConfirmation(true);
    }
  };

  const handleConfirmProcess = () => {
    onProcess(transactions, paymentMethod, referenceId);
    setPaymentMethod('');
    setReferenceId('');
    setShowConfirmation(false);
    onClose();
  };

  const handleCancel = () => {
    setPaymentMethod('');
    setReferenceId('');
    setShowConfirmation(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <PaymentIcon sx={{ color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Batch Payment Processing
            </Typography>
          </Box>
          <IconButton onClick={handleCancel} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {showConfirmation ? (
          <Box>
            <Alert severity="warning" sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Confirm Payment Processing
              </Typography>
              <Typography variant="body2">
                You are about to process {transactionCount} payment{transactionCount !== 1 ? 's' : ''}{' '}
                with a total amount of {formatCurrency(totalAmount)}. This action cannot be undone.
              </Typography>
            </Alert>

            <Box sx={{ bgcolor: 'grey.50', p: 2, borderRadius: 1, mb: 2 }}>
              <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                Payment Method
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>
                {paymentMethods.find((m) => m.value === paymentMethod)?.label}
              </Typography>

              <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                Reference/Transaction ID
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {referenceId}
              </Typography>
            </Box>

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              Transactions to be processed:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {transactionCount} transaction{transactionCount !== 1 ? 's' : ''} totaling{' '}
              <Typography component="span" sx={{ fontWeight: 700, color: 'success.main' }}>
                {formatCurrency(totalAmount)}
              </Typography>
            </Typography>
          </Box>
        ) : (
          <Box>
            {/* Summary Cards */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Box
                sx={{
                  flex: 1,
                  p: 2,
                  bgcolor: 'primary.50',
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'primary.200',
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  Total Transactions
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {transactionCount}
                </Typography>
              </Box>

              <Box
                sx={{
                  flex: 1,
                  p: 2,
                  bgcolor: 'success.50',
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'success.200',
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  Total Amount
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                  {formatCurrency(totalAmount)}
                </Typography>
              </Box>
            </Box>

            {/* Transaction List */}
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Selected Transactions
            </Typography>
            <Box
              sx={{
                maxHeight: 250,
                overflowY: 'auto',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                mb: 3,
              }}
            >
              <List sx={{ p: 0 }}>
                {transactions.map((txn, index) => (
                  <React.Fragment key={txn.id}>
                    {index > 0 && <Divider />}
                    <ListItem sx={{ py: 1.5 }}>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {txn.partnerName}
                            </Typography>
                            <Chip
                              label={getPaymentTypeLabel(txn.type)}
                              size="small"
                              color={getPaymentTypeColor(txn.type)}
                              sx={{ height: 20, fontSize: '0.65rem' }}
                            />
                          </Box>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {txn.id} • {txn.description}
                          </Typography>
                        }
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700, color: 'success.main' }}>
                        {formatCurrency(txn.amount)}
                      </Typography>
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            </Box>

            <Alert severity="info" sx={{ mb: 3 }}>
              All selected transactions will be marked as paid and the payment details will be recorded.
            </Alert>

            {/* Payment Details Form */}
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Payment Details
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                select
                fullWidth
                label="Payment Method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                required
                helperText="Select the method used for payment"
              >
                {paymentMethods.map((method) => (
                  <MenuItem key={method.value} value={method.value}>
                    {method.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                label="Reference/Transaction ID"
                placeholder="e.g., UPI123456789, NEFT987654321"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                required
                helperText="Enter the payment reference or transaction ID for records"
              />
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        {showConfirmation ? (
          <>
            <Button onClick={() => setShowConfirmation(false)}>Back</Button>
            <Button
              startIcon={<CheckCircleIcon />}
              onClick={handleConfirmProcess}
              variant="contained"
              color="success"
            >
              Confirm & Process Payment
            </Button>
          </>
        ) : (
          <>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button
              startIcon={<CheckCircleIcon />}
              onClick={handleProcess}
              variant="contained"
              color="primary"
              disabled={!paymentMethod || !referenceId.trim()}
            >
              Process Payment
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
