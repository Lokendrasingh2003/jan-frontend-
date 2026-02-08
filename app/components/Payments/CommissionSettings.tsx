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
  InputAdornment,
  Alert,
  Paper,
  IconButton,
} from '@mui/material';
import {
  Close as CloseIcon,
  Save as SaveIcon,
  Settings as SettingsIcon,
  Percent as PercentIcon,
  AccountBalance as AccountBalanceIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import { CommissionSettings, defaultCommissionSettings, formatCurrency } from '@/app/lib/payments';

interface CommissionSettingsDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (settings: CommissionSettings) => void;
  initialSettings?: CommissionSettings;
}

// SettingCard component defined outside
const SettingCard = ({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <Paper sx={{ p: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.08)', borderRadius: 2 }}>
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
        {icon}
      </Box>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {description}
        </Typography>
      </Box>
    </Box>
    {children}
  </Paper>
);

export default function CommissionSettingsDialog({
  open,
  onClose,
  onSave,
  initialSettings = defaultCommissionSettings,
}: CommissionSettingsDialogProps) {
  const [settings, setSettings] = useState<CommissionSettings>(initialSettings);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CommissionSettings, string>>>({});

  const handleChange = (field: keyof CommissionSettings, value: number) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CommissionSettings, string>> = {};

    if (settings.statePartnerRate <= 0 || settings.statePartnerRate > 100) {
      newErrors.statePartnerRate = 'Rate must be between 0 and 100';
    }

    if (settings.districtPartnerRate <= 0 || settings.districtPartnerRate > 100) {
      newErrors.districtPartnerRate = 'Rate must be between 0 and 100';
    }

    if (settings.referralBonusAmount < 0) {
      newErrors.referralBonusAmount = 'Amount must be positive';
    }

    if (settings.minimumWithdrawalBalance < 0) {
      newErrors.minimumWithdrawalBalance = 'Amount must be positive';
    }

    if (settings.paymentProcessingFee < 0) {
      newErrors.paymentProcessingFee = 'Fee must be positive';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validate()) {
      setShowConfirmation(true);
    }
  };

  const handleConfirmSave = () => {
    onSave(settings);
    setShowConfirmation(false);
    onClose();
  };

  const handleCancel = () => {
    setSettings(initialSettings);
    setErrors({});
    setShowConfirmation(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <SettingsIcon sx={{ color: 'primary.main', fontSize: 28 }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Commission Settings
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
                Confirm Settings Update
              </Typography>
              <Typography variant="body2">
                You are about to update commission settings. This will affect all future transactions.
                Please review the changes carefully.
              </Typography>
            </Alert>

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              New Settings:
            </Typography>

            <Box
              sx={{
                bgcolor: 'grey.50',
                p: 2,
                borderRadius: 1,
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="caption" color="text.secondary">
                  State Partner Commission
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {settings.statePartnerRate}%
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  District Partner Commission
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {settings.districtPartnerRate}%
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Referral Bonus Amount
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {formatCurrency(settings.referralBonusAmount)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Minimum Withdrawal Balance
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {formatCurrency(settings.minimumWithdrawalBalance)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Payment Processing Fee
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {formatCurrency(settings.paymentProcessingFee)}
                </Typography>
              </Box>
            </Box>
          </Box>
        ) : (
          <Box>
            <Alert severity="info" sx={{ mb: 3 }}>
              Configure commission rates and payment settings for partners and referrals. Changes will
              apply to all future transactions.
            </Alert>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  md: 'repeat(2, 1fr)',
                },
                gap: 3,
              }}
            >
              {/* Partner Commission Rates */}
              <SettingCard
                icon={<PercentIcon sx={{ color: 'primary.main' }} />}
                title="State Partner Commission"
                description="Commission rate for state-level partners"
              >
                <TextField
                  fullWidth
                  type="number"
                  value={settings.statePartnerRate}
                  onChange={(e) => handleChange('statePartnerRate', parseFloat(e.target.value) || 0)}
                  InputProps={{
                    endAdornment: <InputAdornment position="end">%</InputAdornment>,
                  }}
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                  error={!!errors.statePartnerRate}
                  helperText={errors.statePartnerRate}
                />
              </SettingCard>

              <SettingCard
                icon={<PercentIcon sx={{ color: 'primary.main' }} />}
                title="District Partner Commission"
                description="Commission rate for district-level partners"
              >
                <TextField
                  fullWidth
                  type="number"
                  value={settings.districtPartnerRate}
                  onChange={(e) =>
                    handleChange('districtPartnerRate', parseFloat(e.target.value) || 0)
                  }
                  InputProps={{
                    endAdornment: <InputAdornment position="end">%</InputAdornment>,
                  }}
                  inputProps={{ min: 0, max: 100, step: 0.1 }}
                  error={!!errors.districtPartnerRate}
                  helperText={errors.districtPartnerRate}
                />
              </SettingCard>

              {/* Referral Bonus */}
              <SettingCard
                icon={<MoneyIcon sx={{ color: 'primary.main' }} />}
                title="Referral Bonus Amount"
                description="Bonus amount for successful referrals"
              >
                <TextField
                  fullWidth
                  type="number"
                  value={settings.referralBonusAmount}
                  onChange={(e) =>
                    handleChange('referralBonusAmount', parseFloat(e.target.value) || 0)
                  }
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  inputProps={{ min: 0, step: 100 }}
                  error={!!errors.referralBonusAmount}
                  helperText={errors.referralBonusAmount}
                />
              </SettingCard>

              {/* Minimum Withdrawal */}
              <SettingCard
                icon={<AccountBalanceIcon sx={{ color: 'primary.main' }} />}
                title="Minimum Withdrawal Balance"
                description="Minimum balance required for withdrawal"
              >
                <TextField
                  fullWidth
                  type="number"
                  value={settings.minimumWithdrawalBalance}
                  onChange={(e) =>
                    handleChange('minimumWithdrawalBalance', parseFloat(e.target.value) || 0)
                  }
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  inputProps={{ min: 0, step: 100 }}
                  error={!!errors.minimumWithdrawalBalance}
                  helperText={errors.minimumWithdrawalBalance}
                />
              </SettingCard>

              {/* Processing Fee */}
              <SettingCard
                icon={<MoneyIcon sx={{ color: 'primary.main' }} />}
                title="Payment Processing Fee"
                description="Fee charged per payment transaction"
              >
                <TextField
                  fullWidth
                  type="number"
                  value={settings.paymentProcessingFee}
                  onChange={(e) =>
                    handleChange('paymentProcessingFee', parseFloat(e.target.value) || 0)
                  }
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  inputProps={{ min: 0, step: 10 }}
                  error={!!errors.paymentProcessingFee}
                  helperText={errors.paymentProcessingFee}
                />
              </SettingCard>
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        {showConfirmation ? (
          <>
            <Button onClick={() => setShowConfirmation(false)} variant="outlined" color="inherit">
              Go Back
            </Button>
            <Button
              onClick={handleConfirmSave}
              variant="contained"
              startIcon={<SaveIcon />}
              sx={{ minWidth: 120 }}
            >
              Confirm & Save
            </Button>
          </>
        ) : (
          <>
            <Button onClick={handleCancel} variant="outlined" color="inherit">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              variant="contained"
              startIcon={<SaveIcon />}
              sx={{ minWidth: 120 }}
            >
              Save Settings
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
