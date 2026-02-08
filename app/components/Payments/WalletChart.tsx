'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from 'recharts';
import { Box } from '@mui/material';
import type { MonthlyChartPoint } from '@/app/utils/chartUtils';
import { formatCurrency } from '@/app/lib/payments';

interface WalletChartProps {
  data: MonthlyChartPoint[];
}

export default function WalletChart({ data }: WalletChartProps) {
  return (
    <Box sx={{ width: '100%', height: 250 }}>
      <ResponsiveContainer width="100%" height="100%" minHeight={250}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" style={{ fontSize: '12px' }} />
          <YAxis
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            formatter={(value) => (value ? formatCurrency(Number(value)) : '')}
            contentStyle={{
              borderRadius: 8,
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="income" fill="#4caf50" name="Income" radius={[8, 8, 0, 0]} />
          <Bar dataKey="expense" fill="#f44336" name="Expense" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
}
