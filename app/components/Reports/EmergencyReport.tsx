'use client';

import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import {
  LocalHospital as MedicalIcon,
  Warning as DisasterIcon,
  FileDownload as DownloadIcon,
  Print as PrintIcon,
  Speed as SpeedIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getEmergencyStats } from '../../lib/reportData';
import ReportExportDialog, { ExportOptions } from './ReportExportDialog';

const COLORS = ['#E67E22', '#3498DB', '#27AE60', '#E74C3C'];

const EmergencyReport: React.FC = () => {
  const [emergencyType, setEmergencyType] = useState<string>('all');
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const stats = getEmergencyStats();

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
            Emergency Report
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Comprehensive emergency response analytics and insights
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

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Emergency Type</InputLabel>
            <Select
              value={emergencyType}
              label="Emergency Type"
              onChange={(e) => setEmergencyType(e.target.value)}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="medical">Medical</MenuItem>
              <MenuItem value="fire">Fire</MenuItem>
              <MenuItem value="police">Police</MenuItem>
              <MenuItem value="disaster">Disaster</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Key Metrics */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
        <Card sx={{ background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Total Emergencies
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {stats.totalEmergencies.toLocaleString()}
                </Typography>
              </Box>
              <DisasterIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Avg Response Time
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {stats.avgResponseTime}m
                </Typography>
              </Box>
              <SpeedIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Resolution Rate
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {stats.resolutionRate}%
                </Typography>
              </Box>
              <CheckCircleIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ background: 'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)', color: 'white' }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                  Most Common
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {stats.byType[0].type}
                </Typography>
              </Box>
              <MedicalIcon sx={{ fontSize: 50, opacity: 0.3 }} />
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Charts Row 1 */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3, mb: 3 }}>
        {/* Emergencies by Type - Pie Chart */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Emergencies by Type
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.byType}
                cx="50%"
                cy="50%"
                labelLine={false}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                label={(props: any) => `${props.type}: ${props.percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {stats.byType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>

        {/* Emergencies Over Time - Line Chart */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Emergencies Over Time
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.overTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#E67E22" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </Box>

      {/* Charts Row 2 */}
      <Box>
        {/* Top Locations - Bar Chart */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Top Districts by Incident Count
          </Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.byLocation}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="location" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#3498DB" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Box>

      {/* Export Dialog */}
      <ReportExportDialog
        open={exportDialogOpen}
        onClose={() => setExportDialogOpen(false)}
        reportTitle="Emergency Report"
        onExport={handleExport}
      />
    </Box>
  );
};

export default EmergencyReport;
