'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  CircularProgress,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Close as CloseIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  CheckCircle as CheckCircleIcon,
  Help as HelpIcon,
} from '@mui/icons-material';

export type DialogType = 'warning' | 'error' | 'info' | 'success' | 'confirm';

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  message: string | React.ReactNode;
  type?: DialogType;
  confirmText?: string;
  cancelText?: string;
  confirmColor?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  showCloseButton?: boolean;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const typeConfig: Record<
  DialogType,
  {
    icon: React.ReactElement;
    color: string;
    bgcolor: string;
  }
> = {
  warning: {
    icon: <WarningIcon />,
    color: '#ed6c02',
    bgcolor: '#fff3e0',
  },
  error: {
    icon: <ErrorIcon />,
    color: '#d32f2f',
    bgcolor: '#ffebee',
  },
  info: {
    icon: <InfoIcon />,
    color: '#0288d1',
    bgcolor: '#e3f2fd',
  },
  success: {
    icon: <CheckCircleIcon />,
    color: '#2e7d32',
    bgcolor: '#e8f5e9',
  },
  confirm: {
    icon: <HelpIcon />,
    color: '#1976d2',
    bgcolor: '#e3f2fd',
  },
};

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  type = 'confirm',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmColor = 'primary',
  showCloseButton = true,
  maxWidth = 'sm',
}: ConfirmDialogProps) {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const config = typeConfig[type];

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Confirmation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: theme.shadows[24],
        },
      }}
    >
      {/* Close Button */}
      {showCloseButton && (
        <IconButton
          onClick={handleClose}
          disabled={loading}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'grey.500',
            '&:hover': {
              bgcolor: alpha(theme.palette.error.main, 0.08),
              color: 'error.main',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      )}

      {/* Title with Icon */}
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          pb: 2,
          pr: 6,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: config.bgcolor,
            color: config.color,
            flexShrink: 0,
            '& svg': {
              fontSize: 28,
            },
          }}
        >
          {config.icon}
        </Box>
        <Typography
          variant="h6"
          component="div"
          sx={{
            fontWeight: 600,
            fontSize: { xs: '1.125rem', sm: '1.25rem' },
          }}
        >
          {title}
        </Typography>
      </DialogTitle>

      {/* Content */}
      <DialogContent sx={{ pt: 0, pb: 3 }}>
        {typeof message === 'string' ? (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              lineHeight: 1.6,
              pl: { xs: 0, sm: 8 },
            }}
          >
            {message}
          </Typography>
        ) : (
          <Box sx={{ pl: { xs: 0, sm: 8 } }}>{message}</Box>
        )}
      </DialogContent>

      {/* Actions */}
      <DialogActions
        sx={{
          px: 3,
          pb: 3,
          gap: 1,
        }}
      >
        <Button
          onClick={handleClose}
          disabled={loading}
          variant="outlined"
          sx={{
            minWidth: 100,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
            '&:hover': {
              bgcolor: alpha(theme.palette.grey[500], 0.08),
            },
          }}
        >
          {cancelText}
        </Button>
        <Button
          onClick={handleConfirm}
          disabled={loading}
          variant="contained"
          color={confirmColor}
          sx={{
            minWidth: 100,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 500,
            position: 'relative',
          }}
        >
          {loading ? (
            <>
              <Box sx={{ visibility: 'hidden' }}>{confirmText}</Box>
              <CircularProgress
                size={20}
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  marginTop: '-10px',
                  marginLeft: '-10px',
                  color: 'inherit',
                }}
              />
            </>
          ) : (
            confirmText
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
