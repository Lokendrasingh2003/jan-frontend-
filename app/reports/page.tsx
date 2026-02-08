'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tooltip,
} from '@mui/material';
import {
  Emergency as EmergencyIcon,
  People as PeopleIcon,
  AccountBalance as FinanceIcon,
  QrCode as QrIcon,
  Person as UserIcon,
  CalendarToday as CalendarIcon,
  FileDownload as DownloadIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import {
  EmergencyReport,
  PartnerPerformanceReport,
  FinancialReport,
} from '../components/Reports';
import { FadeIn, AnimatedCard } from '@/app/components/UI';
import { useAnimatedNumber, usePageTransition } from '@/app/hooks';

type ReportType = 'overview' | 'emergency' | 'partner' | 'financial' | 'user' | 'qr';
type DateRangeType = 'today' | 'last7days' | 'lastMonth' | 'lastQuarter' | 'custom';
type ExportFormatType = 'pdf' | 'csv' | 'excel';

export default function ReportsPage() {
  const [activeReport, setActiveReport] = useState<ReportType>('overview');
  const [dateRange, setDateRange] = useState<DateRangeType>('lastMonth');
  const [exportFormat, setExportFormat] = useState<ExportFormatType>('pdf');
  const isMounted = usePageTransition();

  // Animated statistics
  const totalEmergencies = useAnimatedNumber(1247, 1500);
  const activePartners = useAnimatedNumber(5, 1000);
  const totalRevenue = useAnimatedNumber(16.1, 1500);
  const resolutionRate = useAnimatedNumber(87.3, 1500);

  const reportCards = [
    {
      id: 'emergency' as ReportType,
      title: 'Emergency Report',
      description: 'Response times, incident types, and resolution rates',
      icon: EmergencyIcon,
      color: '#E74C3C',
      gradient: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
    },
    {
      id: 'partner' as ReportType,
      title: 'Partner Performance',
      description: 'Revenue, commissions, and user engagement',
      icon: PeopleIcon,
      color: '#3498DB',
      gradient: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
    },
    {
      id: 'financial' as ReportType,
      title: 'Financial Report',
      description: 'Income, expenses, and financial analytics',
      icon: FinanceIcon,
      color: '#27AE60',
      gradient: 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
    },
    {
      id: 'user' as ReportType,
      title: 'User Activity',
      description: 'User engagement and activity patterns',
      icon: UserIcon,
      color: '#F39C12',
      gradient: 'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)',
      comingSoon: true,
    },
    {
      id: 'qr' as ReportType,
      title: 'QR Scan Report',
      description: 'QR code scanning analytics and trends',
      icon: QrIcon,
      color: '#9B59B6',
      gradient: 'linear-gradient(135deg, #30CFD0 0%, #330867 100%)',
      comingSoon: true,
    },
  ];

  const handleGenerateReport = () => {
    console.log('Generating report...', { dateRange, exportFormat });
    alert(`Generating report for ${dateRange} as ${exportFormat.toUpperCase()}`);
  };

  const renderReportContent = () => {
    switch (activeReport) {
      case 'emergency':
        return <EmergencyReport />;
      case 'partner':
        return <PartnerPerformanceReport />;
      case 'financial':
        return <FinancialReport />;
      case 'user':
      case 'qr':
        return (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" color="text.secondary" gutterBottom>
              Coming Soon
            </Typography>
            <Typography color="text.secondary">
              This report type is currently under development
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  if (activeReport !== 'overview') {
    return (
      <Box sx={{ opacity: isMounted ? 1 : 0, transition: 'opacity 0.3s ease-in' }}>
        <FadeIn>
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
            <Tooltip title="Return to reports overview" arrow>
              <Button
                onClick={() => setActiveReport('overview')}
                sx={{ mb: 2, textTransform: 'none' }}
                startIcon={<ArrowBackIcon />}
                aria-label="Back to reports"
              >
                Back to Reports
              </Button>
            </Tooltip>
          </Box>
        </FadeIn>
        <FadeIn delay={100}>
          {renderReportContent()}
        </FadeIn>
      </Box>
    );
  }

  return (
    <>
      <Box sx={{
        p: { xs: 2, sm: 3 },
        opacity: isMounted ? 1 : 0,
        transition: 'opacity 0.3s ease-in'
      }}>
        {/* Header */}
        <FadeIn>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" fontWeight={700} color="#001F5C" gutterBottom>
              Reports & Analytics
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Generate comprehensive reports and analyze your data with powerful insights
            </Typography>
          </Box>
        </FadeIn>

        {/* Quick Report Cards */}
        <FadeIn delay={100}>
          <Typography variant="h6" fontWeight={600} color="#001F5C" gutterBottom sx={{ mb: 2 }}>
            Quick Reports
          </Typography>
        </FadeIn>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3, mb: 4 }}>
          {reportCards.map((report, index) => (
            <FadeIn key={report.id} delay={150 + index * 50}>
              <Tooltip 
                title={report.comingSoon ? 'This report is coming soon' : `View ${report.title}`} 
                arrow
              >
                <div>
                  <AnimatedCard>
                    <Card
                      sx={{
                        height: '100%',
                        cursor: report.comingSoon ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s',
                        position: 'relative',
                        overflow: 'hidden',
                        opacity: report.comingSoon ? 0.7 : 1,
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: '4px',
                          background: report.gradient,
                        },
                      }}
                      onClick={() => !report.comingSoon && setActiveReport(report.id)}
                      role="button"
                      tabIndex={report.comingSoon ? -1 : 0}
                      aria-label={`${report.title}: ${report.description}`}
                      aria-disabled={report.comingSoon}
                    >
                      <CardContent sx={{ pt: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                          <Box
                            sx={{
                              background: report.gradient,
                              borderRadius: 2,
                              p: 1.5,
                              mr: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                            aria-hidden="true"
                          >
                            <report.icon sx={{ fontSize: 32, color: 'white' }} />
                          </Box>
                          {report.comingSoon && (
                            <Box
                              sx={{
                                ml: 'auto',
                                backgroundColor: '#FFF4E6',
                                color: '#E67E22',
                                px: 1.5,
                                py: 0.5,
                                borderRadius: 1,
                                fontSize: '0.75rem',
                                fontWeight: 600,
                              }}
                              aria-label="Coming soon badge"
                            >
                              Coming Soon
                            </Box>
                          )}
                        </Box>
                        <Typography variant="h6" fontWeight={600} gutterBottom>
                          {report.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {report.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </AnimatedCard>
                </div>
              </Tooltip>
            </FadeIn>
          ))}
        </Box>

        {/* Report Configuration */}
        <FadeIn delay={400}>
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" fontWeight={600} color="#001F5C" gutterBottom sx={{ mb: 3 }}>
              Generate Custom Report
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
              <FormControl fullWidth>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={dateRange}
                  label="Date Range"
                  onChange={(e) => setDateRange(e.target.value as DateRangeType)}
                  aria-label="Select date range for report"
                >
                  <MenuItem value="today">Today</MenuItem>
                  <MenuItem value="last7days">Last 7 Days</MenuItem>
                  <MenuItem value="lastMonth">Last Month</MenuItem>
                  <MenuItem value="lastQuarter">Last Quarter</MenuItem>
                  <MenuItem value="custom">Custom Range</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Export Format</InputLabel>
                <Select
                  value={exportFormat}
                  label="Export Format"
                  onChange={(e) => setExportFormat(e.target.value as ExportFormatType)}
                  aria-label="Select export format"
                >
                  <MenuItem value="pdf">PDF Document</MenuItem>
                  <MenuItem value="csv">CSV (Data Only)</MenuItem>
                  <MenuItem value="excel">Excel Spreadsheet</MenuItem>
                </Select>
              </FormControl>
              <Tooltip title="Download report with selected parameters" arrow>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  startIcon={<DownloadIcon />}
                  onClick={handleGenerateReport}
                  sx={{
                    backgroundColor: '#E67E22',
                    height: '56px',
                    textTransform: 'none',
                    fontSize: '1rem',
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: '#D46D11',
                    },
                  }}
                  aria-label="Generate and download report"
                >
                  Generate Report
                </Button>
              </Tooltip>
            </Box>
          </Paper>
        </FadeIn>

        {/* Quick Stats Preview */}
        <FadeIn delay={500}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} color="#001F5C" gutterBottom sx={{ mb: 3 }}>
              Quick Overview
            </Typography>
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
              gap: 3 
            }}>
              <AnimatedCard>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <Typography 
                    variant="h4" 
                    fontWeight={700} 
                    color="#E74C3C"
                    aria-label={`${totalEmergencies} total emergencies`}
                  >
                    {Math.round(totalEmergencies).toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Emergencies
                  </Typography>
                </Box>
              </AnimatedCard>
              
              <AnimatedCard>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <Typography 
                    variant="h4" 
                    fontWeight={700} 
                    color="#3498DB"
                    aria-label={`${activePartners} active partners`}
                  >
                    {Math.round(activePartners)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Partners
                  </Typography>
                </Box>
              </AnimatedCard>
              
              <AnimatedCard>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <Typography 
                    variant="h4" 
                    fontWeight={700} 
                    color="#27AE60"
                    aria-label={`₹${totalRevenue.toFixed(1)} million total revenue`}
                  >
                    ₹{totalRevenue.toFixed(1)}M
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Revenue
                  </Typography>
                </Box>
              </AnimatedCard>
              
              <AnimatedCard>
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <Typography 
                    variant="h4" 
                    fontWeight={700} 
                    color="#F39C12"
                    aria-label={`${resolutionRate.toFixed(1)}% resolution rate`}
                  >
                    {resolutionRate.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Resolution Rate
                  </Typography>
                </Box>
              </AnimatedCard>
            </Box>
          </Paper>
        </FadeIn>
      </Box>
    </>
  );
}
