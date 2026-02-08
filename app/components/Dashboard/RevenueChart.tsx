'use client';

import React, { useState } from 'react';
import { Box, useTheme, alpha, Typography, ToggleButtonGroup, ToggleButton, Theme } from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from 'recharts';
import { DashboardCard } from '@/app/components/UI';

interface RevenueData {
  month: string;
  statePartner: number;
  districtPartner: number;
  total: number;
}

interface PayloadEntry {
  name: string;
  value: number;
  color: string;
  payload: RevenueData;
}

interface TooltipProps {
  active?: boolean;
  payload?: PayloadEntry[];
  label?: string;
  theme: Theme;
}

const CustomTooltip: React.FC<TooltipProps> = ({ active, payload, label, theme }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          bgcolor: alpha(theme.palette.background.paper, 0.98),
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 2,
          p: 1.5,
          boxShadow: theme.shadows[8],
          minWidth: 180,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
          {label} 2026
        </Typography>
        {payload.map((entry, index: number) => (
          <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: entry.color,
              }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ flex: 1, fontSize: '0.8rem' }}>
              {entry.name}:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
              ₹{(entry.value / 1000).toFixed(1)}K
            </Typography>
          </Box>
        ))}
        <Box
          sx={{
            borderTop: `1px solid ${theme.palette.divider}`,
            mt: 1,
            pt: 0.5,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            Total:
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            ₹{(payload[0]?.payload.total / 1000).toFixed(1)}K
          </Typography>
        </Box>
      </Box>
    );
  }
  return null;
};

export default function RevenueChart() {
  const theme = useTheme();
  const [chartType, setChartType] = useState<'line' | 'area'>('area');

  // Mock revenue data for last 6 months
  const revenueData: RevenueData[] = [
    {
      month: 'Sep',
      statePartner: 45000,
      districtPartner: 28000,
      total: 73000,
    },
    {
      month: 'Oct',
      statePartner: 52000,
      districtPartner: 31000,
      total: 83000,
    },
    {
      month: 'Nov',
      statePartner: 48000,
      districtPartner: 35000,
      total: 83000,
    },
    {
      month: 'Dec',
      statePartner: 61000,
      districtPartner: 42000,
      total: 103000,
    },
    {
      month: 'Jan',
      statePartner: 58000,
      districtPartner: 38000,
      total: 96000,
    },
    {
      month: 'Feb',
      statePartner: 67000,
      districtPartner: 45000,
      total: 112000,
    },
  ];

  const totalRevenue = revenueData[revenueData.length - 1].total;
  const previousRevenue = revenueData[revenueData.length - 2].total;
  const growth = (((totalRevenue - previousRevenue) / previousRevenue) * 100).toFixed(1);

  const handleChartTypeChange = (
    _event: React.MouseEvent<HTMLElement>,
    newType: 'line' | 'area' | null
  ) => {
    if (newType !== null) {
      setChartType(newType);
    }
  };

  return (
    <DashboardCard
      title="Revenue Trend"
      subtitle={`Commission earnings - ${growth}% growth this month`}
      actions={[
        {
          label: 'Export',
          onClick: () => console.log('Export revenue data'),
        },
        {
          label: 'Settings',
          onClick: () => console.log('Chart settings'),
        },
      ]}
    >
      {/* Chart Type Selector */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 16,
                height: 3,
                borderRadius: 1,
                bgcolor: theme.palette.primary.main,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              State Partner
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 16,
                height: 3,
                borderRadius: 1,
                bgcolor: theme.palette.secondary.main,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              District Partner
            </Typography>
          </Box>
        </Box>

        <ToggleButtonGroup
          value={chartType}
          exclusive
          onChange={handleChartTypeChange}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              textTransform: 'none',
              fontWeight: 500,
              px: 2,
              borderRadius: 1,
              fontSize: '0.75rem',
              '&.Mui-selected': {
                bgcolor: alpha(theme.palette.primary.main, 0.15),
                color: theme.palette.primary.main,
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.25),
                },
              },
            },
          }}
        >
          <ToggleButton value="line">Line</ToggleButton>
          <ToggleButton value="area">Area</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Chart */}
      <Box sx={{ width: '100%', height: 350, mt: 2, minHeight: 350 }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={350}>
          {chartType === 'line' ? (
            <LineChart
              data={revenueData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <defs>
                <linearGradient id="colorState" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorDistrict" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.8} />
                  <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={alpha(theme.palette.divider, 0.5)}
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                stroke={theme.palette.divider}
              />
              <YAxis
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                stroke={theme.palette.divider}
                tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip theme={theme} />} />
              <Legend
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
              />
              <Line
                type="monotone"
                dataKey="statePartner"
                name="State Partner"
                stroke={theme.palette.primary.main}
                strokeWidth={3}
                dot={{ fill: theme.palette.primary.main, strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7, strokeWidth: 0 }}
                animationDuration={1000}
                animationEasing="ease-in-out"
              />
              <Line
                type="monotone"
                dataKey="districtPartner"
                name="District Partner"
                stroke={theme.palette.secondary.main}
                strokeWidth={3}
                dot={{ fill: theme.palette.secondary.main, strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7, strokeWidth: 0 }}
                animationDuration={1000}
                animationEasing="ease-in-out"
              />
            </LineChart>
          ) : (
            <AreaChart
              data={revenueData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <defs>
                <linearGradient id="colorState" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="colorDistrict" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={alpha(theme.palette.divider, 0.5)}
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                stroke={theme.palette.divider}
              />
              <YAxis
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                stroke={theme.palette.divider}
                tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip theme={theme} />} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="rect" />
              <Area
                type="monotone"
                dataKey="statePartner"
                name="State Partner"
                stroke={theme.palette.primary.main}
                strokeWidth={2}
                fill="url(#colorState)"
                animationDuration={1000}
                animationEasing="ease-in-out"
              />
              <Area
                type="monotone"
                dataKey="districtPartner"
                name="District Partner"
                stroke={theme.palette.secondary.main}
                strokeWidth={2}
                fill="url(#colorDistrict)"
                animationDuration={1000}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </Box>

      {/* Summary Stats */}
      <Box
        sx={{
          mt: 3,
          p: 2,
          bgcolor: alpha(theme.palette.primary.main, 0.05),
          borderRadius: 2,
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Total Revenue
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            ₹{(totalRevenue / 1000).toFixed(1)}K
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Avg. Monthly
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            ₹
            {(
              revenueData.reduce((sum, item) => sum + item.total, 0) /
              revenueData.length /
              1000
            ).toFixed(1)}
            K
          </Typography>
        </Box>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Growth
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: parseFloat(growth) >= 0 ? 'success.main' : 'error.main',
            }}
          >
            {growth}%
          </Typography>
        </Box>
      </Box>
    </DashboardCard>
  );
}
