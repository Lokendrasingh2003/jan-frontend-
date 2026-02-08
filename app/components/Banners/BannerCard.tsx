'use client';

import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Box,
  Tooltip,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Schedule as ScheduleIcon,
  Link as LinkIcon,
} from '@mui/icons-material';
import { CustomChip } from '@/app/components/UI';

interface Banner {
  id: string;
  title: string;
  description: string;
  image: string;
  startDate: string;
  endDate: string;
  targetUrl?: string;
  status: 'active' | 'scheduled' | 'expired' | 'inactive';
}

interface BannerCardProps {
  banner: Banner;
  onEdit: (banner: Banner) => void;
  onDelete: (id: string) => void;
  onPreview: (banner: Banner) => void;
}

export default function BannerCard({ banner, onEdit, onDelete, onPreview }: BannerCardProps) {
  const theme = useTheme();

  const getStatusType = (status: Banner['status']): 'active' | 'inactive' | 'pending' | 'info' | 'default' => {
    switch (status) {
      case 'active':
        return 'active';
      case 'scheduled':
        return 'pending';
      case 'expired':
        return 'inactive';
      case 'inactive':
        return 'inactive';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        border: `1px solid ${theme.palette.divider}`,
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: theme.shadows[8],
          borderColor: theme.palette.primary.main,
          '& .banner-actions': {
            opacity: 1,
            transform: 'translateY(0)',
          },
          '& .banner-overlay': {
            opacity: 1,
          },
        },
      }}
    >
      {/* Image with Overlay */}
      <Box sx={{ position: 'relative', paddingTop: '56.25%', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          image={banner.image}
          alt={banner.title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />

        {/* Status Badge */}
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 1,
          }}
        >
          <CustomChip
            label={banner.status}
            status={getStatusType(banner.status)}
            size="small"
          />
        </Box>

        {/* Hover Overlay */}
        <Box
          className="banner-overlay"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            bgcolor: alpha(theme.palette.common.black, 0.5),
            opacity: 0,
            transition: 'opacity 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
          }}
        >
          <Tooltip title="Preview">
            <IconButton
              onClick={() => onPreview(banner)}
              sx={{
                bgcolor: theme.palette.common.white,
                '&:hover': {
                  bgcolor: alpha(theme.palette.common.white, 0.9),
                },
              }}
            >
              <VisibilityIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton
              onClick={() => onEdit(banner)}
              sx={{
                bgcolor: theme.palette.common.white,
                '&:hover': {
                  bgcolor: alpha(theme.palette.common.white, 0.9),
                },
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              onClick={() => onDelete(banner.id)}
              sx={{
                bgcolor: theme.palette.common.white,
                color: theme.palette.error.main,
                '&:hover': {
                  bgcolor: alpha(theme.palette.error.main, 0.1),
                },
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Content */}
      <CardContent sx={{ flex: 1, p: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: '1rem',
            mb: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {banner.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: '2.5em',
          }}
        >
          {banner.description}
        </Typography>

        {/* Schedule Info */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            p: 1.5,
            borderRadius: 1,
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <ScheduleIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              Start: {formatDate(banner.startDate)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <ScheduleIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              End: {formatDate(banner.endDate)}
            </Typography>
          </Box>
        </Box>

        {/* Target URL */}
        {banner.targetUrl && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              mt: 1.5,
              p: 1,
              borderRadius: 1,
              bgcolor: alpha(theme.palette.info.main, 0.05),
            }}
          >
            <LinkIcon sx={{ fontSize: 14, color: theme.palette.info.main }} />
            <Typography
              variant="caption"
              sx={{
                color: theme.palette.info.main,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {banner.targetUrl}
            </Typography>
          </Box>
        )}
      </CardContent>

      {/* Quick Actions (Mobile) */}
      <CardActions
        className="banner-actions"
        sx={{
          p: 2,
          pt: 0,
          gap: 1,
          display: { xs: 'flex', sm: 'none' },
          opacity: { xs: 1, sm: 0 },
          transform: { xs: 'none', sm: 'translateY(10px)' },
          transition: 'all 0.3s ease',
        }}
      >
        <Tooltip title="Preview">
          <IconButton
            size="small"
            onClick={() => onPreview(banner)}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Edit">
          <IconButton
            size="small"
            onClick={() => onEdit(banner)}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton
            size="small"
            onClick={() => onDelete(banner.id)}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              color: theme.palette.error.main,
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}
