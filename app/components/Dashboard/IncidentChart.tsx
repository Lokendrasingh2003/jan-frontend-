'use client';

import React, { useState } from 'react';
import { Box, useTheme, alpha, Typography, ToggleButtonGroup, ToggleButton, Theme } from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { DashboardCard } from '@/app/components/UI';

interface ChartData {
  name: string;
  count: number;
  color: string;
}

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: ChartData;
  }>;
  totalIncidents: number;
  theme: Theme;
}

const CustomTooltip: React.FC<TooltipProps> = ({ active, payload, totalIncidents, theme }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const percentage = ((data.count / totalIncidents) * 100).toFixed(1);
    
    return (
      <Box
        sx={{
          bgcolor: alpha(theme.palette.background.paper, 0.98),
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 2,
          p: 1.5,
          boxShadow: theme.shadows[8],
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
          {data.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Count: <strong>{data.count}</strong>
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {percentage}% of total
        </Typography>
      </Box>
    );
  }
  return null;
};

export default function IncidentChart() {
  const theme = useTheme();
  const [period, setPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  // Mock data for emergency types breakdown
  const getData = (): ChartData[] => {
    const data30d: ChartData[] = [
      { name: 'Medical', count: 145, color: theme.palette.error.main },
      { name: 'Accident', count: 98, color: theme.palette.warning.main },
      { name: 'Fire', count: 23, color: '#ff6b35' },
      { name: 'Child Alert', count: 67, color: theme.palette.info.main },
      { name: 'Wrong Parking', count: 189, color: theme.palette.secondary.main },
      { name: 'Flood', count: 12, color: '#1976d2' },
      { name: 'Other', count: 45, color: theme.palette.grey[500] },
    ];

    const data7d: ChartData[] = [
      { name: 'Medical', count: 34, color: theme.palette.error.main },
      { name: 'Accident', count: 23, color: theme.palette.warning.main },
      { name: 'Fire', count: 5, color: '#ff6b35' },
      { name: 'Child Alert', count: 15, color: theme.palette.info.main },
      { name: 'Wrong Parking', count: 44, color: theme.palette.secondary.main },
      { name: 'Flood', count: 2, color: '#1976d2' },
      { name: 'Other', count: 10, color: theme.palette.grey[500] },
    ];

    const data90d: ChartData[] = [
      { name: 'Medical', count: 432, color: theme.palette.error.main },
      { name: 'Accident', count: 289, color: theme.palette.warning.main },
      { name: 'Fire', count: 67, color: '#ff6b35' },
      { name: 'Child Alert', count: 198, color: theme.palette.info.main },
      { name: 'Wrong Parking', count: 567, color: theme.palette.secondary.main },
      { name: 'Flood', count: 34, color: '#1976d2' },
      { name: 'Other', count: 123, color: theme.palette.grey[500] },
    ];

    return period === '7d' ? data7d : period === '30d' ? data30d : data90d;
  };

  const data = getData();
  const totalIncidents = data.reduce((sum, item) => sum + item.count, 0);

  const handlePeriodChange = (_event: React.MouseEvent<HTMLElement>, newPeriod: '7d' | '30d' | '90d' | null) => {
    if (newPeriod !== null) {
      setPeriod(newPeriod);
    }
  };

  return (
    <DashboardCard
      title="Emergency Types Breakdown"
      subtitle={`Last ${period === '7d' ? '7 days' : period === '30d' ? '30 days' : '90 days'} - Total: ${totalIncidents} incidents`}
      actions={[
        {
          label: 'Download',
          onClick: () => console.log('Download chart'),
        },
        {
          label: 'Share',
          onClick: () => console.log('Share chart'),
        },
      ]}
    >
      {/* Period Selector */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
        <ToggleButtonGroup
          value={period}
          exclusive
          onChange={handlePeriodChange}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              textTransform: 'none',
              fontWeight: 500,
              px: 2,
              borderRadius: 2,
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
          <ToggleButton value="7d">7 Days</ToggleButton>
          <ToggleButton value="30d">30 Days</ToggleButton>
          <ToggleButton value="90d">90 Days</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Chart */}
      <Box sx={{ width: '100%', height: 300, mt: 2, minHeight: 300 }}>
        <ResponsiveContainer width="100%" height="100%" minHeight={300}>
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            barSize={60}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={alpha(theme.palette.divider, 0.5)}
              vertical={false}
            />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={80}
              tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
              stroke={theme.palette.divider}
            />
            <YAxis
              tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
              stroke={theme.palette.divider}
            />
            <Tooltip 
              content={<CustomTooltip totalIncidents={totalIncidents} theme={theme} />} 
              cursor={{ fill: alpha(theme.palette.primary.main, 0.05) }} 
            />
            <Legend
              wrapperStyle={{
                paddingTop: '20px',
              }}
              iconType="circle"
            />
            <Bar
              dataKey="count"
              name="Incidents"
              radius={[8, 8, 0, 0]}
              animationDuration={800}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </DashboardCard>
  );
}
