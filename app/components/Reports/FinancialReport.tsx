'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import {
  FileDownload as DownloadIcon,
  Print as PrintIcon,
  TrendingUp as TrendingUpIcon,
  AccountBalance as BalanceIcon,
  MonetizationOn as MoneyIcon,
  HourglassEmpty as PendingIcon,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getFinancialSummary } from '../../lib/reportData';
import ReportExportDialog, { ExportOptions } from './ReportExportDialog';

const COLORS = ['#E67E22', '#3498DB'];

const FinancialReport: React.FC = () => {
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const financials = getFinancialSummary();

  const handleExport = (options: ExportOptions) => {
    console.log('Exporting with options:', options);
    alert(`Exporting as ${options.format.toUpperCase()}...`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#001F5C" gutterBottom>
            Financial Report
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Comprehensive financial overview and revenue analysis
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            sx={{ textTransform: 'none' }}
          >
            Print
          </Button>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={() => setExportDialogOpen(true)}
            sx={{
              backgroundColor: '#E67E22',
              textTransform: 'none',
              '&:hover': { backgroundColor: '#D46D11' },
            }}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Financial Summary Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
        <Card sx={{ background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Total Income
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  ₹{(financials.totalIncome / 1000000).toFixed(2)}M
                </Typography>
              </Box>
              <MoneyIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Total Commission
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  ₹{(financials.totalCommission / 1000).toFixed(0)}K
                </Typography>
              </Box>
              <TrendingUpIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Net Revenue
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  ₹{(financials.netRevenue / 1000000).toFixed(2)}M
                </Typography>
              </Box>
              <BalanceIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Pending Settlements
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  ₹{(financials.pendingSettlements / 1000).toFixed(0)}K
                </Typography>
              </Box>
              <PendingIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Executive Summary */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Executive Summary
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3 }}>
          <Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Profit Margin
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {((financials.netRevenue / financials.totalIncome) * 100).toFixed(1)}%
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Commission Rate
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {((financials.totalCommission / financials.totalIncome) * 100).toFixed(1)}%
              </Typography>
            </Box>
          </Box>
          <Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Month-over-Month Growth
              </Typography>
              <Typography variant="h6" fontWeight={600} color="success.main">
                +23.5%
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Settlement Pending %
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {((financials.pendingSettlements / financials.totalIncome) * 100).toFixed(1)}%
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Charts */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3, mb: 3 }}>
        {/* Income vs Expense */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Income vs Expense (Last 6 Months)
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={financials.incomeVsExpense}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${(Number(value) / 1000).toFixed(0)}K`} />
              <Legend />
              <Bar dataKey="income" fill="#27AE60" name="Income" />
              <Bar dataKey="expense" fill="#E74C3C" name="Expense" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        {/* Commission Breakdown */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Commission Breakdown
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={financials.commissionBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                label={(props: any) =>
                  `${props.partnerType.split(' ')[0]}: ₹${(props.amount / 1000).toFixed(0)}K`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="amount"
              >
                {financials.commissionBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${(Number(value) / 1000).toFixed(0)}K`} />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Box>

      {/* Monthly Revenue Trend */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Monthly Revenue Trend
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={financials.monthlyTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${(Number(value) / 1000).toFixed(0)}K`} />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#E67E22"
              strokeWidth={3}
              name="Revenue"
            />
          </LineChart>
        </ResponsiveContainer>
      </Paper>

      {/* Export Dialog */}
      <ReportExportDialog
        open={exportDialogOpen}
        onClose={() => setExportDialogOpen(false)}
        reportTitle="Financial Report"
        onExport={handleExport}
      />
    </Box>
  );
};

export default FinancialReport;
