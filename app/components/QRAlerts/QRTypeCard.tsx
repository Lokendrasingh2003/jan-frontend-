'use client';

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Key as KeyIcon,
  PhoneAndroid as PhoneIcon,
  Laptop as LaptopIcon,
  Pets as PetsIcon,
  LocalParking as ParkingIcon,
  Traffic as TrafficIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import { QRAlertType } from '@/app/lib/qrAlerts';

interface TypeBreakdownItem {
  type: QRAlertType;
  label: string;
  count: number;
}

interface QRTypeCardProps {
  typeBreakdown: TypeBreakdownItem[];
  onTypeClick?: (type: QRAlertType | null) => void;
}

const QRTypeCard: React.FC<QRTypeCardProps> = ({ typeBreakdown, onTypeClick }) => {
  const theme = useTheme();
  const getTypeIcon = (type: QRAlertType) => {
    const iconProps = { fontSize: 'small' as const };
    switch (type) {
      case 'key_chain':
        return <KeyIcon {...iconProps} />;
      case 'mobile':
        return <PhoneIcon {...iconProps} />;
      case 'laptop':
        return <LaptopIcon {...iconProps} />;
      case 'dog':
        return <PetsIcon {...iconProps} />;
      case 'wrong_parking':
        return <ParkingIcon {...iconProps} />;
      case 'highway_nhai':
        return <TrafficIcon {...iconProps} />;
    }
  };

  const getTypeColor = (type: QRAlertType): 'warning' | 'primary' | 'info' | 'success' | 'error' => {
    switch (type) {
      case 'key_chain':
        return 'warning';
      case 'mobile':
        return 'primary';
      case 'laptop':
        return 'info';
      case 'dog':
        return 'success';
      case 'wrong_parking':
        return 'error';
      case 'highway_nhai':
        return 'warning';
    }
  };

  const totalAlerts = typeBreakdown.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TrendingUpIcon color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Alert Types
            </Typography>
          </Box>
          <Chip
            label={`${totalAlerts} Total`}
            size="small"
            color="primary"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {typeBreakdown.map((item) => {
            const percentage = totalAlerts > 0 ? (item.count / totalAlerts) * 100 : 0;
            
            return (
              <Box
                key={item.type}
                onClick={() => onTypeClick?.(item.type)}
                sx={{
                  p: 1.5,
                  borderRadius: 1.5,
                  bgcolor: 'action.hover',
                  cursor: onTypeClick ? 'pointer' : 'default',
                  transition: 'all 0.2s ease',
                  '&:hover': onTypeClick ? {
                    bgcolor: 'action.selected',
                    transform: 'translateX(4px)',
                  } : {},
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: 1,
                        bgcolor: alpha(
                          theme.palette[getTypeColor(item.type)].main,
                          0.12
                        ),
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: theme.palette[getTypeColor(item.type)].main,
                      }}
                    >
                      {getTypeIcon(item.type)}
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {item.label}
                    </Typography>
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: theme.palette[getTypeColor(item.type)].main,
                    }}
                  >
                    {item.count}
                  </Typography>
                </Box>

                {/* Progress Bar */}
                <Box
                  sx={{
                    height: 6,
                    bgcolor: 'background.paper',
                    borderRadius: 3,
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${percentage}%`,
                      bgcolor: theme.palette[getTypeColor(item.type)].main,
                      borderRadius: 3,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </Box>
                
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mt: 0.5, textAlign: 'right' }}
                >
                  {percentage.toFixed(1)}%
                </Typography>
              </Box>
            );
          })}
        </Box>

        {totalAlerts === 0 && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 4,
              gap: 1,
            }}
          >
            <TrendingUpIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
            <Typography variant="body2" color="text.secondary">
              No alerts yet
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default QRTypeCard;
