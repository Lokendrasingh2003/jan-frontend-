'use client';

import React, { useMemo } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Chip,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  AccountBalanceWallet as WalletIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import dynamic from 'next/dynamic';
import {
  Transaction,
  formatCurrency,
  getTopEarners,
  getPaymentTypeColor,
  getPaymentTypeLabel,
} from '@/app/lib/payments';
import { formatDateClient, useIsClient } from '@/app/utils/clientDate';
import { buildMonthlyChartData, getRecentTransactions } from '@/app/utils/chartUtils';

const WalletChart = dynamic(() => import('./WalletChart'), {
  ssr: false,
  loading: () => (
    <Box sx={{ width: '100%', height: 250, bgcolor: 'grey.50', borderRadius: 2 }} />
  ),
});

interface WalletOverviewProps {
  transactions: Transaction[];
  totalBalance: number;
}

export default function WalletOverview({ transactions, totalBalance }: WalletOverviewProps) {
  const isClient = useIsClient();
  const referenceDate = '2024-02-05';

  const monthlyData = useMemo(
    () => (isClient ? buildMonthlyChartData(transactions, 6, referenceDate) : []),
    [isClient, transactions]
  );
  const topEarners = useMemo(() => getTopEarners(transactions, 5), [transactions]);
  const recentTransactions = useMemo(
    () => (isClient ? getRecentTransactions(transactions, 5) : []),
    [isClient, transactions]
  );

  return (
    <Card sx={{ boxShadow: '0 4px 20px rgba(0,0,0,0.1)', borderRadius: 3 }}>
      <CardContent sx={{ p: 3 }}>
        {/* Total Balance */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              bgcolor: 'success.50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
            }}
          >
            <WalletIcon sx={{ color: 'success.main', fontSize: 40 }} />
          </Box>
          <Typography variant="h3" sx={{ fontWeight: 700, color: 'success.main', mb: 1 }}>
            {formatCurrency(totalBalance)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Total Wallet Balance
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Income vs Expense Chart */}
        <Box sx={{ mb: 4, width: '100%' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Income vs Expense (Last 6 Months)
          </Typography>
          <WalletChart data={monthlyData} />
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Top Earners */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Top Earners
          </Typography>
          <List sx={{ p: 0 }}>
            {topEarners.map((earner, index) => (
              <React.Fragment key={earner.id}>
                {index > 0 && <Divider />}
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor:
                          index === 0
                            ? 'warning.main'
                            : index === 1
                            ? 'grey.400'
                            : index === 2
                            ? '#cd7f32'
                            : 'primary.main',
                        width: 40,
                        height: 40,
                      }}
                    >
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : <PersonIcon />}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {earner.name}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="caption" color="text.secondary">
                        {earner.id}
                      </Typography>
                    }
                  />
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'success.main' }}>
                    {formatCurrency(earner.amount)}
                  </Typography>
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Recent Transactions */}
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Recent Transactions
          </Typography>
          <List sx={{ p: 0 }}>
            {recentTransactions.map((txn, index) => (
              <React.Fragment key={txn.id}>
                {index > 0 && <Divider />}
                <ListItem sx={{ px: 0, py: 1.5, alignItems: 'flex-start' }}>
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor: `${getPaymentTypeColor(txn.type)}.50`,
                        width: 40,
                        height: 40,
                      }}
                    >
                      {txn.transactionType === 'credit' ? (
                        <TrendingUpIcon sx={{ color: `${getPaymentTypeColor(txn.type)}.main` }} />
                      ) : (
                        <Typography sx={{ color: `${getPaymentTypeColor(txn.type)}.main`, fontWeight: 700 }}>
                          -
                        </Typography>
                      )}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {txn.partnerName}
                        </Typography>
                        <Chip
                          label={getPaymentTypeLabel(txn.type)}
                          size="small"
                          color={getPaymentTypeColor(txn.type)}
                          sx={{ height: 20, fontSize: '0.65rem' }}
                        />
                      </Box>
                    }
                    secondary={
                      <>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {txn.id} • {isClient ? formatDateClient(txn.date) : '-'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {txn.description}
                        </Typography>
                      </>
                    }
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 700,
                      color: txn.transactionType === 'credit' ? 'success.main' : 'error.main',
                      mt: 0.5,
                    }}
                  >
                    {txn.transactionType === 'credit' ? '+' : '-'}
                    {formatCurrency(txn.amount)}
                  </Typography>
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        </Box>
      </CardContent>
    </Card>
  );
}
