'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Rating,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material';
import {
  FileDownload as DownloadIcon,
  Print as PrintIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  AttachMoney as MoneyIcon,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getPartnerPerformance } from '../../lib/reportData';
import ReportExportDialog, { ExportOptions } from './ReportExportDialog';

type SortField = 'revenue' | 'commission' | 'activeUsers' | 'rating';
type SortOrder = 'asc' | 'desc';

const PartnerPerformanceReport: React.FC = () => {
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [sortField, setSortField] = useState<SortField>('revenue');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const partners = getPartnerPerformance();

  const sortedPartners = [...partners].sort((a, b) => {
    const multiplier = sortOrder === 'asc' ? 1 : -1;
    return (a[sortField] - b[sortField]) * multiplier;
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const handleExport = (options: ExportOptions) => {
    console.log('Exporting with options:', options);
    alert(`Exporting as ${options.format.toUpperCase()}...`);
  };

  const handlePrint = () => {
    window.print();
  };

  // Data for top performers chart
  const topPerformersData = partners.slice(0, 5).map((p) => ({
    name: p.name.split(' ')[0],
    revenue: p.revenue / 1000,
    commission: p.commission / 1000,
  }));

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#001F5C" gutterBottom>
            Partner Performance Report
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Analyze partner revenue, commissions, and user engagement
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

      {/* Summary Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: 3 }}>
        <Card sx={{ background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Total Revenue
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  ₹{(partners.reduce((sum, p) => sum + p.revenue, 0) / 1000000).toFixed(2)}M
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
                <Typography variant="h4" fontWeight={700}>
                  ₹{(partners.reduce((sum, p) => sum + p.commission, 0) / 1000).toFixed(0)}K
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
                  Total Active Users
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {partners.reduce((sum, p) => sum + p.activeUsers, 0).toLocaleString()}
                </Typography>
              </Box>
              <PeopleIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Top Performers Chart */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Top 5 Partners by Revenue
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topPerformersData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value}K`} />
            <Legend />
            <Bar dataKey="revenue" fill="#E67E22" name="Revenue (₹K)" />
            <Bar dataKey="commission" fill="#3498DB" name="Commission (₹K)" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* Partners Table */}
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          All Partners Performance
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <strong>Partner Name</strong>
                </TableCell>
                <TableCell>
                  <strong>Type</strong>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'revenue'}
                    direction={sortField === 'revenue' ? sortOrder : 'desc'}
                    onClick={() => handleSort('revenue')}
                  >
                    <strong>Revenue</strong>
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'commission'}
                    direction={sortField === 'commission' ? sortOrder : 'desc'}
                    onClick={() => handleSort('commission')}
                  >
                    <strong>Commission</strong>
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'activeUsers'}
                    direction={sortField === 'activeUsers' ? sortOrder : 'desc'}
                    onClick={() => handleSort('activeUsers')}
                  >
                    <strong>Active Users</strong>
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <strong>Referrals</strong>
                </TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'rating'}
                    direction={sortField === 'rating' ? sortOrder : 'desc'}
                    onClick={() => handleSort('rating')}
                  >
                    <strong>Rating</strong>
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <strong>Growth</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sortedPartners.map((partner) => (
                <TableRow key={partner.id} hover>
                  <TableCell>{partner.name}</TableCell>
                  <TableCell>
                    <Chip
                      label={partner.type}
                      size="small"
                      color={partner.type === 'State' ? 'primary' : 'secondary'}
                    />
                  </TableCell>
                  <TableCell>₹{(partner.revenue / 1000).toFixed(0)}K</TableCell>
                  <TableCell>₹{(partner.commission / 1000).toFixed(0)}K</TableCell>
                  <TableCell>{partner.activeUsers.toLocaleString()}</TableCell>
                  <TableCell>{partner.referrals}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={partner.rating} readOnly precision={0.1} size="small" />
                      <Typography variant="body2">({partner.rating})</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`+${partner.revenueGrowth}%`}
                      size="small"
                      sx={{
                        backgroundColor: '#E8F5E9',
                        color: '#2E7D32',
                        fontWeight: 600,
                      }}
                      icon={<TrendingUpIcon />}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Export Dialog */}
      <ReportExportDialog
        open={exportDialogOpen}
        onClose={() => setExportDialogOpen(false)}
        reportTitle="Partner Performance Report"
        onExport={handleExport}
      />
    </Box>
  );
};

export default PartnerPerformanceReport;
