'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  TextField,
  Switch,
  FormControlLabel,
  Box,
  Typography,
  Divider,
} from '@mui/material';
import {
  PictureAsPdf as PdfIcon,
  TableChart as CsvIcon,
  Description as ExcelIcon,
  Download as DownloadIcon,
  Email as EmailIcon,
} from '@mui/icons-material';

interface ReportExportDialogProps {
  open: boolean;
  onClose: () => void;
  reportTitle: string;
  onExport: (options: ExportOptions) => void;
}

export interface ExportOptions {
  format: 'pdf' | 'csv' | 'excel';
  includeCharts: boolean;
  emailReport: boolean;
  email?: string;
}

const ReportExportDialog: React.FC<ReportExportDialogProps> = ({
  open,
  onClose,
  reportTitle,
  onExport,
}) => {
  const [format, setFormat] = useState<'pdf' | 'csv' | 'excel'>('pdf');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [emailReport, setEmailReport] = useState(false);
  const [email, setEmail] = useState('');

  const handleExport = () => {
    onExport({
      format,
      includeCharts,
      emailReport,
      email: emailReport ? email : undefined,
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" fontWeight={600}>
          Export {reportTitle}
        </Typography>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Format Selection */}
          <FormControl component="fieldset">
            <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1.5 }}>
              Select Export Format
            </FormLabel>
            <RadioGroup value={format} onChange={(e) => setFormat(e.target.value as 'pdf' | 'csv' | 'excel')}>  
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    border: '2px solid',
                    borderColor: format === 'pdf' ? '#E67E22' : '#E5E7EB',
                    borderRadius: 2,
                    p: 1.5,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      borderColor: '#E67E22',
                      backgroundColor: '#FFF5F0',
                    },
                  }}
                  onClick={() => setFormat('pdf')}
                >
                  <FormControlLabel
                    value="pdf"
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PdfIcon sx={{ color: '#E67E22' }} />
                        <Box>
                          <Typography fontWeight={600}>PDF</Typography>
                          <Typography variant="caption" color="text.secondary">
                            Best for printing and sharing
                          </Typography>
                        </Box>
                      </Box>
                    }
                  />
                </Box>

                <Box
                  sx={{
                    border: '2px solid',
                    borderColor: format === 'csv' ? '#E67E22' : '#E5E7EB',
                    borderRadius: 2,
                    p: 1.5,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      borderColor: '#E67E22',
                      backgroundColor: '#FFF5F0',
                    },
                  }}
                  onClick={() => setFormat('csv')}
                >
                  <FormControlLabel
                    value="csv"
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CsvIcon sx={{ color: '#10B981' }} />
                        <Box>
                          <Typography fontWeight={600}>CSV</Typography>
                          <Typography variant="caption" color="text.secondary">
                            Data only, no formatting
                          </Typography>
                        </Box>
                      </Box>
                    }
                  />
                </Box>

                <Box
                  sx={{
                    border: '2px solid',
                    borderColor: format === 'excel' ? '#E67E22' : '#E5E7EB',
                    borderRadius: 2,
                    p: 1.5,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      borderColor: '#E67E22',
                      backgroundColor: '#FFF5F0',
                    },
                  }}
                  onClick={() => setFormat('excel')}
                >
                  <FormControlLabel
                    value="excel"
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <ExcelIcon sx={{ color: '#059669' }} />
                        <Box>
                          <Typography fontWeight={600}>Excel</Typography>
                          <Typography variant="caption" color="text.secondary">
                            Formatted spreadsheet with charts
                          </Typography>
                        </Box>
                      </Box>
                    }
                  />
                </Box>
              </Box>
            </RadioGroup>
          </FormControl>

          <Divider />

          {/* Include Charts Option */}
          {(format === 'pdf' || format === 'excel') && (
            <FormControlLabel
              control={
                <Switch
                  checked={includeCharts}
                  onChange={(e) => setIncludeCharts(e.target.checked)}
                  color="warning"
                />
              }
              label={
                <Box>
                  <Typography fontWeight={600}>Include Charts</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Export with visual charts and graphs
                  </Typography>
                </Box>
              }
            />
          )}

          <Divider />

          {/* Email Option */}
          <Box>
            <FormControlLabel
              control={
                <Switch
                  checked={emailReport}
                  onChange={(e) => setEmailReport(e.target.checked)}
                  color="warning"
                />
              }
              label={
                <Box>
                  <Typography fontWeight={600}>Email Report</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Send report to email address
                  </Typography>
                </Box>
              }
            />
            {emailReport && (
              <TextField
                fullWidth
                type="email"
                label="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                sx={{ mt: 2 }}
                InputProps={{
                  startAdornment: <EmailIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2.5 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleExport}
          startIcon={emailReport ? <EmailIcon /> : <DownloadIcon />}
          sx={{
            backgroundColor: '#E67E22',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: '#D46D11',
            },
          }}
        >
          {emailReport ? 'Send Report' : 'Download Report'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReportExportDialog;
