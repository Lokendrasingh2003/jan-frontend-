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
  Chip,
  Divider,
  Paper,
  IconButton,
  Tabs,
  Tab,
  Stack,
} from '@mui/material';
import {
  Close as CloseIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
  AttachMoney as MoneyIcon,
  TrendingUp as TrendingUpIcon,
  Description as DescriptionIcon,
  Edit as EditIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Block as BlockIcon,
  Message as MessageIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import { Partner, getPartnerTypeLabel, getStatusColor, formatCurrency } from '@/app/lib/partners';

interface PartnerDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  partner: Partner | null;
  onEdit: (partner: Partner) => void;
  onApprove?: (partner: Partner) => void;
  onReject?: (partner: Partner) => void;
  onDeactivate?: (partner: Partner) => void;
  onMessage?: (partner: Partner) => void;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`partner-tabpanel-${index}`}
      aria-labelledby={`partner-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

function InfoRow({ label, value, icon }: { label: string; value: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
      {icon && <Box sx={{ mr: 2, color: 'primary.main', mt: 0.5 }}>{icon}</Box>}
      <Box sx={{ flex: 1 }}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
}

export default function PartnerDetailsDialog({
  open,
  onClose,
  partner,
  onEdit,
  onApprove,
  onReject,
  onDeactivate,
  onMessage,
}: PartnerDetailsDialogProps) {
  const [activeTab, setActiveTab] = useState(0);

  if (!partner) return null;

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6">Partner Details</Typography>
            <Chip
              label={getPartnerTypeLabel(partner.type)}
              color="primary"
              size="small"
              variant="outlined"
            />
            <Chip
              label={partner.status.toUpperCase()}
              color={getStatusColor(partner.status)}
              size="small"
            />
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <Divider />

      <DialogContent>
        <Tabs value={activeTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
          <Tab label="Personal Info" />
          <Tab label="Business Info" />
          <Tab label="Performance" />
          <Tab label="Documents" />
        </Tabs>

        {/* Personal Info Tab */}
        <TabPanel value={activeTab} index={0}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
              Contact Information
            </Typography>
            <InfoRow label="Partner ID" value={partner.id} />
            <InfoRow label="Full Name" value={partner.name} icon={<BusinessIcon fontSize="small" />} />
            <InfoRow label="Email" value={partner.email} icon={<EmailIcon fontSize="small" />} />
            <InfoRow label="Phone" value={partner.phone} icon={<PhoneIcon fontSize="small" />} />
            <InfoRow label="Address" value={partner.address} icon={<LocationIcon fontSize="small" />} />
            <InfoRow
              label="Join Date"
              value={new Date(partner.joinDate).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            />
          </Paper>
        </TabPanel>

        {/* Business Info Tab */}
        <TabPanel value={activeTab} index={1}>
          <Stack spacing={3}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
              <Paper sx={{ p: 3, flex: 1 }}>
                <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
                  Business Details
                </Typography>
                <InfoRow label="Company Name" value={partner.companyName} />
                <InfoRow label="GST Number" value={partner.gstNumber} />
                <InfoRow label="Registration Number" value={partner.registrationNumber} />
              </Paper>

              <Paper sx={{ p: 3, flex: 1 }}>
                <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
                  Territory
                </Typography>
                <InfoRow label="Partner Type" value={getPartnerTypeLabel(partner.type)} />
                <InfoRow label="State" value={partner.state} />
                {partner.district && <InfoRow label="District" value={partner.district} />}
              </Paper>
            </Stack>

            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
                Commission Structure
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                <Box sx={{ flex: 1 }}>
                  <InfoRow
                      label="Commission Rate"
                      value={`${partner.commissionRate}%`}
                      icon={<MoneyIcon fontSize="small" />}
                    />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <InfoRow
                    label="Total Earned"
                    value={formatCurrency(partner.totalEarned)}
                    icon={<TrendingUpIcon fontSize="small" />}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <InfoRow
                    label="Pending Payment"
                    value={formatCurrency(partner.pendingPayment)}
                    icon={<MoneyIcon fontSize="small" />}
                  />
                </Box>
              </Stack>
            </Paper>
          </Stack>
        </TabPanel>

        {/* Performance Tab */}
        <TabPanel value={activeTab} index={2}>
          <Stack spacing={3}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
                Performance Metrics
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ flexWrap: 'wrap' }}>
                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: 0 }}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'primary.50', borderRadius: 2 }}>
                    <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700 }}>
                      {partner.usersReferred}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Users Referred
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: 0 }}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'success.50', borderRadius: 2 }}>
                    <Typography variant="h4" color="success.main" sx={{ fontWeight: 700 }}>
                      {partner.activeUsers}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Active Users
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: 0 }}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'info.50', borderRadius: 2 }}>
                    <Typography variant="h4" color="info.main" sx={{ fontWeight: 700 }}>
                      {formatCurrency(partner.totalRevenue)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Revenue
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: 0 }}>
                  <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'warning.50', borderRadius: 2 }}>
                    <Typography variant="h4" color="warning.main" sx={{ fontWeight: 700 }}>
                      {partner.activeUsers > 0
                        ? ((partner.activeUsers / partner.usersReferred) * 100).toFixed(1)
                        : 0}
                      %
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Conversion Rate
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
                Activity Log
              </Typography>
              {partner.activityLog.length > 0 ? (
                <Box>
                  {partner.activityLog.map((activity) => (
                    <Box
                      key={activity.id}
                      sx={{
                        display: 'flex',
                        gap: 2,
                        mb: 2,
                        pb: 2,
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        '&:last-child': { borderBottom: 0, mb: 0, pb: 0 },
                      }}
                    >
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          bgcolor: 'primary.main',
                          mt: 0.5,
                          flexShrink: 0,
                        }}
                      />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {activity.action}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activity.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(activity.timestamp).toLocaleString('en-IN')} • {activity.performer}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No activity recorded yet.
                </Typography>
              )}
            </Paper>
          </Stack>
        </TabPanel>

        {/* Documents Tab */}
        <TabPanel value={activeTab} index={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 3, fontWeight: 600 }}>
              Uploaded Documents
            </Typography>
            <Stack spacing={2}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Paper sx={{ p: 2, bgcolor: 'grey.50', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DescriptionIcon color="primary" />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        ID Proof
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {partner.documents.idProof || 'Not uploaded'}
                      </Typography>
                    </Box>
                  </Box>
                  {partner.documents.idProof && (
                    <IconButton size="small" color="primary">
                      <DownloadIcon fontSize="small" />
                    </IconButton>
                  )}
                </Paper>

                <Paper sx={{ p: 2, bgcolor: 'grey.50', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DescriptionIcon color="primary" />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Address Proof
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {partner.documents.addressProof || 'Not uploaded'}
                      </Typography>
                    </Box>
                  </Box>
                  {partner.documents.addressProof && (
                    <IconButton size="small" color="primary">
                      <DownloadIcon fontSize="small" />
                    </IconButton>
                  )}
                </Paper>
              </Stack>

              <Paper sx={{ p: 2, bgcolor: 'grey.50', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <DescriptionIcon color="primary" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Partnership Agreement
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {partner.documents.agreement || 'Not uploaded'}
                    </Typography>
                  </Box>
                </Box>
                {partner.documents.agreement && (
                  <IconButton size="small" color="primary">
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                )}
              </Paper>
            </Stack>
          </Paper>
        </TabPanel>
      </DialogContent>

      <Divider />

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flex: 1 }}>
          {partner.status === 'pending' && onApprove && onReject && (
            <>
              <Button
                startIcon={<CheckCircleIcon />}
                variant="contained"
                color="success"
                onClick={() => onApprove(partner)}
              >
                Approve
              </Button>
              <Button
                startIcon={<CancelIcon />}
                variant="outlined"
                color="error"
                onClick={() => onReject(partner)}
              >
                Reject
              </Button>
            </>
          )}

          {partner.status === 'active' && onDeactivate && (
            <Button
              startIcon={<BlockIcon />}
              variant="outlined"
              color="warning"
              onClick={() => onDeactivate(partner)}
            >
              Deactivate
            </Button>
          )}

          {onMessage && (
            <Button startIcon={<MessageIcon />} variant="outlined" onClick={() => onMessage(partner)}>
              Send Message
            </Button>
          )}
        </Box>

        <Button startIcon={<EditIcon />} variant="outlined" onClick={() => onEdit(partner)}>
          Edit
        </Button>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
