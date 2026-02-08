'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  MenuItem,
  Box,
  Typography,
  Switch,
  InputAdornment,
  Alert,
  Stack,
} from '@mui/material';
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import { Partner, PartnerType, INDIAN_STATES, DISTRICTS_BY_STATE } from '@/app/lib/partners';

interface PartnerFormProps {
  open: boolean;
  onClose: () => void;
  onSave: (partner: Partial<Partner>) => void;
  partner?: Partner | null;
  mode: 'add' | 'edit';
}

export default function PartnerForm({ open, onClose, onSave, partner, mode }: PartnerFormProps) {
  const [formData, setFormData] = useState({
    type: 'state' as PartnerType,
    name: '',
    email: '',
    phone: '',
    companyName: '',
    gstNumber: '',
    registrationNumber: '',
    state: '',
    district: '',
    commissionRate: 3,
    address: '',
    status: 'active' as 'active' | 'inactive',
    documents: {
      idProof: '' as string | undefined,
      addressProof: '' as string | undefined,
      agreement: '' as string | undefined,
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [availableDistricts, setAvailableDistricts] = useState<string[]>([]);

  useEffect(() => {
    if (partner && mode === 'edit') {
      const newFormData = {
        type: partner.type,
        name: partner.name,
        email: partner.email,
        phone: partner.phone,
        companyName: partner.companyName,
        gstNumber: partner.gstNumber,
        registrationNumber: partner.registrationNumber,
        state: partner.state,
        district: partner.district || '',
        commissionRate: partner.commissionRate,
        address: partner.address,
        status: partner.status === 'pending' ? 'active' : partner.status,
        documents: partner.documents,
      };
      setFormData(newFormData);

      if (partner.state && DISTRICTS_BY_STATE[partner.state]) {
        setAvailableDistricts(DISTRICTS_BY_STATE[partner.state]);
      } else {
        setAvailableDistricts([]);
      }
    } else {
      // Reset form for add mode
      setFormData({
        type: 'state',
        name: '',
        email: '',
        phone: '',
        companyName: '',
        gstNumber: '',
        registrationNumber: '',
        state: '',
        district: '',
        commissionRate: 3,
        address: '',
        status: 'active',
        documents: {
          idProof: '',
          addressProof: '',
          agreement: '',
        },
      });
      setAvailableDistricts([]);
    }
    setErrors({});
  }, [partner, mode, open]);

  const handleChange = (field: string, value: string | number | boolean) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };
      
      // Auto-set commission rate and clear district based on type
      if (field === 'type') {
        if (value === 'state') {
          newData.commissionRate = 3;
          newData.district = '';
          setAvailableDistricts([]);
        } else {
          newData.commissionRate = 5;
        }
      }
      
      // Update available districts when state changes
      if (field === 'state') {
        const stateValue = value as string;
        if (stateValue && DISTRICTS_BY_STATE[stateValue]) {
          setAvailableDistricts(DISTRICTS_BY_STATE[stateValue]);
        } else {
          setAvailableDistricts([]);
          newData.district = '';
        }
      }
      
      return newData;
    });
    
    // Clear error when field is modified
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleDocumentUpload = (docType: 'idProof' | 'addressProof' | 'agreement') => {
    // Mock file upload - in real app, this would handle actual file upload
    const fileName = `${docType}_${Date.now()}.pdf`;
    setFormData((prev) => ({
      ...prev,
      documents: {
        ...prev.documents,
        [docType]: fileName,
      },
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.gstNumber.trim()) {
      newErrors.gstNumber = 'GST number is required';
    } else if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(formData.gstNumber)) {
      newErrors.gstNumber = 'Invalid GST number format';
    }
    if (!formData.state) newErrors.state = 'State is required';
    if (formData.type === 'district' && !formData.district) {
      newErrors.district = 'District is required for district partners';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const partnerData: Partial<Partner> = {
      ...formData,
      id: partner?.id || `${formData.type === 'state' ? 'SP' : 'DP'}-${Date.now()}`,
      totalRevenue: partner?.totalRevenue || 0,
      totalEarned: partner?.totalEarned || 0,
      pendingPayment: partner?.pendingPayment || 0,
      usersReferred: partner?.usersReferred || 0,
      activeUsers: partner?.activeUsers || 0,
      joinDate: partner?.joinDate || new Date(),
      activityLog: partner?.activityLog || [],
    };

    onSave(partnerData);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {mode === 'add' ? 'Add New Partner' : `Edit Partner - ${partner?.id}`}
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ py: 2 }}>
          {/* Partner Type */}
          <FormControl component="fieldset" sx={{ mb: 3 }}>
            <FormLabel component="legend">Partner Type</FormLabel>
            <RadioGroup
              row
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value as PartnerType)}
            >
              <FormControlLabel value="state" control={<Radio />} label="State Partner (3% Commission)" />
              <FormControlLabel value="district" control={<Radio />} label="District Partner (5% Commission)" />
            </RadioGroup>
          </FormControl>

          <Stack spacing={3}>
            {/* Personal Information */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Personal Information
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <TextField
                fullWidth
                label="Full Name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                error={!!errors.name}
                helperText={errors.name}
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                required
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <TextField
                fullWidth
                label="Phone"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                error={!!errors.phone}
                helperText={errors.phone}
                placeholder="+91 98765 43210"
                required
              />
              <TextField
                fullWidth
                label="Address"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                error={!!errors.address}
                helperText={errors.address}
                required
              />
            </Stack>

            {/* Business Information */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2 }}>
              Business Information
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <TextField
                fullWidth
                label="Company Name"
                value={formData.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                error={!!errors.companyName}
                helperText={errors.companyName}
                required
              />
              <TextField
                fullWidth
                label="GST Number"
                value={formData.gstNumber}
                onChange={(e) => handleChange('gstNumber', e.target.value.toUpperCase())}
                error={!!errors.gstNumber}
                helperText={errors.gstNumber || 'Format: 22AAAAA0000A1Z5'}
                required
              />
            </Stack>

            <Box>
              <TextField
                fullWidth
                label="Registration Number"
                value={formData.registrationNumber}
                onChange={(e) => handleChange('registrationNumber', e.target.value)}
              />
            </Box>

            {/* Territory */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2 }}>
              Territory
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <TextField
                fullWidth
                select
                label="State"
                value={formData.state}
                onChange={(e) => handleChange('state', e.target.value)}
                error={!!errors.state}
                helperText={errors.state}
                required
              >
                {INDIAN_STATES.map((state) => (
                  <MenuItem key={state} value={state}>
                    {state}
                  </MenuItem>
                ))}
              </TextField>

              {formData.type === 'district' && (
                <Box sx={{ flex: 1 }}>
                  <TextField
                    fullWidth
                    select
                  label="District"
                  value={formData.district}
                  onChange={(e) => handleChange('district', e.target.value)}
                  error={!!errors.district}
                  helperText={errors.district}
                  disabled={!formData.state || availableDistricts.length === 0}
                  required
                >
                  {availableDistricts.map((district) => (
                    <MenuItem key={district} value={district}>
                      {district}
                    </MenuItem>
                  ))}
                </TextField>
                {formData.state && availableDistricts.length === 0 && (
                  <Alert severity="info" sx={{ mt: 1 }}>
                    No districts available for this state in demo
                  </Alert>
                )}
                </Box>
              )}
            </Stack>

            {/* Commission */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2 }}>
              Commission
            </Typography>

            <Box sx={{ maxWidth: { sm: '50%' } }}>
              <TextField
                fullWidth
                label="Commission Rate"
                type="number"
                value={formData.commissionRate}
                onChange={(e) => handleChange('commissionRate', parseFloat(e.target.value))}
                InputProps={{
                  endAdornment: <InputAdornment position="end">%</InputAdornment>,
                }}
                inputProps={{ min: 0, max: 10, step: 0.5 }}
                helperText="Default: 3% for State, 5% for District"
              />
            </Box>

            {/* Documents */}
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2 }}>
              Documents
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                onClick={() => handleDocumentUpload('idProof')}
              >
                {formData.documents.idProof ? 'ID Proof ✓' : 'Upload ID Proof'}
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                onClick={() => handleDocumentUpload('addressProof')}
              >
                {formData.documents.addressProof ? 'Address Proof ✓' : 'Upload Address Proof'}
              </Button>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<CloudUploadIcon />}
                onClick={() => handleDocumentUpload('agreement')}
              >
                {formData.documents.agreement ? 'Agreement ✓' : 'Upload Agreement'}
              </Button>
            </Stack>

            {/* Status */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Status
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.status === 'active'}
                    onChange={(e) => handleChange('status', e.target.checked ? 'active' : 'inactive')}
                  />
                }
                label={formData.status === 'active' ? 'Active' : 'Inactive'}
              />
            </Box>
          </Stack>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {mode === 'add' ? 'Add Partner' : 'Save Changes'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
