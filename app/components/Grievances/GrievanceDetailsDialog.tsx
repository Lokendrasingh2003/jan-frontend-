'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  IconButton,
  Chip,
  TextField,
  Divider,
  Avatar,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Link,
} from '@mui/material';
import {
  Close as CloseIcon,
  AttachFile as AttachFileIcon,
  Send as SendIcon,
  Download as DownloadIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon,
  Assignment as AssignmentIcon,
  TrendingUp as EscalateIcon,
} from '@mui/icons-material';
import type { GrievanceTicket, GrievanceStatus } from '@/app/types';

interface GrievanceDetailsDialogProps {
  open: boolean;
  grievance: GrievanceTicket | null;
  onClose: () => void;
  onStatusChange: (grievanceId: string, newStatus: GrievanceStatus) => void;
  onReply: (grievanceId: string, message: string, attachments?: File[]) => void;
  onAssign: (grievanceId: string) => void;
  onEscalate: (grievanceId: string) => void;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical':
      return '#D32F2F';
    case 'high':
      return '#F57C00';
    case 'medium':
      return '#FFA000';
    case 'low':
      return '#388E3C';
    default:
      return '#757575';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'new':
      return '#1976D2';
    case 'in_progress':
      return '#F57C00';
    case 'resolved':
      return '#388E3C';
    case 'closed':
      return '#757575';
    default:
      return '#757575';
  }
};

const getCategoryLabel = (category: string) => {
  return category.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function GrievanceDetailsDialog({
  open,
  grievance,
  onClose,
  onStatusChange,
  onReply,
  onAssign,
  onEscalate,
}: GrievanceDetailsDialogProps) {
  const [replyMessage, setReplyMessage] = useState('');
  const [replyAttachments, setReplyAttachments] = useState<File[]>([]);
  const [newStatus, setNewStatus] = useState<GrievanceStatus | ''>('');

  if (!grievance) return null;

  const handleSendReply = () => {
    if (!replyMessage.trim()) return;
    onReply(grievance.id, replyMessage, replyAttachments);
    setReplyMessage('');
    setReplyAttachments([]);
  };

  const handleStatusChange = () => {
    if (newStatus) {
      onStatusChange(grievance.id, newStatus);
      setNewStatus('');
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setReplyAttachments([...replyAttachments, ...Array.from(event.target.files)]);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              {grievance.subject}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Ticket ID: {grievance.ticketId}
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers sx={{ p: 3 }}>
        {/* Ticket Info Section */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Ticket Information
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
            <Box sx={{ flex: '1 1 45%' }}>
              <Typography variant="caption" color="text.secondary">
                Category
              </Typography>
              <Typography variant="body2">
                <Chip
                  label={getCategoryLabel(grievance.category)}
                  size="small"
                  sx={{ mt: 0.5 }}
                />
              </Typography>
            </Box>
            <Box sx={{ flex: '1 1 45%' }}>
              <Typography variant="caption" color="text.secondary">
                Priority
              </Typography>
              <Typography variant="body2">
                <Chip
                  label={grievance.priority.toUpperCase()}
                  size="small"
                  sx={{
                    mt: 0.5,
                    backgroundColor: getPriorityColor(grievance.priority),
                    color: 'white',
                    fontWeight: 600,
                  }}
                />
              </Typography>
            </Box>
            <Box sx={{ flex: '1 1 45%' }}>
              <Typography variant="caption" color="text.secondary">
                Status
              </Typography>
              <Typography variant="body2">
                <Chip
                  label={grievance.status.replace('_', ' ').toUpperCase()}
                  size="small"
                  sx={{
                    mt: 0.5,
                    backgroundColor: getStatusColor(grievance.status),
                    color: 'white',
                  }}
                />
              </Typography>
            </Box>
            <Box sx={{ flex: '1 1 45%' }}>
              <Typography variant="caption" color="text.secondary">
                Created
              </Typography>
              <Typography variant="body2">
                {grievance.createdAt.toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Submitter Info Section */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Submitter Information
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {grievance.submitter.type === 'user' ? <PersonIcon fontSize="small" /> : <BusinessIcon fontSize="small" />}
              <Typography variant="body2">
                <strong>{grievance.submitter.name}</strong>
                <Chip
                  label={grievance.submitter.type.toUpperCase()}
                  size="small"
                  sx={{ ml: 1, height: 20, fontSize: '0.7rem' }}
                />
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <EmailIcon fontSize="small" color="action" />
              <Link href={`mailto:${grievance.submitter.email}`} underline="hover" variant="body2">
                {grievance.submitter.email}
              </Link>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PhoneIcon fontSize="small" color="action" />
              <Link href={`tel:${grievance.submitter.phone}`} underline="hover" variant="body2">
                {grievance.submitter.phone}
              </Link>
            </Box>
          </Box>
        </Paper>

        {/* Assigned To Section */}
        {grievance.assignedTo ? (
          <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Assigned To
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: '#1976D2' }}>
                {grievance.assignedTo.name.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="body2" fontWeight={500}>
                  {grievance.assignedTo.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {grievance.assignedTo.department}
                </Typography>
              </Box>
            </Box>
          </Paper>
        ) : (
          <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#FFF3E0' }}>
            <Typography variant="body2" color="warning.main">
              ⚠️ This ticket is not assigned yet
            </Typography>
          </Paper>
        )}

        {/* Description Section */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Description
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>
            {grievance.description}
          </Typography>
        </Paper>

        {/* Attachments Section */}
        {grievance.attachments.length > 0 && (
          <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Attachments ({grievance.attachments.length})
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
              {grievance.attachments.map((attachment) => (
                <Box
                  key={attachment.id}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    p: 1,
                    borderRadius: 1,
                    bgcolor: '#F5F5F5',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AttachFileIcon fontSize="small" />
                    <Box>
                      <Typography variant="body2">{attachment.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {(attachment.size / 1024).toFixed(2)} KB
                      </Typography>
                    </Box>
                  </Box>
                  <IconButton size="small">
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                </Box>
              ))}
            </Box>
          </Paper>
        )}

        {/* Conversation Thread */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
          <Typography variant="subtitle2" fontWeight={600} gutterBottom>
            Conversation Thread
          </Typography>
          <Box sx={{ mt: 2, maxHeight: 400, overflowY: 'auto' }}>
            {grievance.conversation.map((reply, index) => (
              <Box key={reply.id} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: reply.author.type === 'admin' ? '#1976D2' : '#757575',
                    }}
                  >
                    {reply.author.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="body2" fontWeight={600}>
                        {reply.author.name}
                      </Typography>
                      <Chip
                        label={reply.author.type.toUpperCase()}
                        size="small"
                        sx={{ height: 18, fontSize: '0.65rem' }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {reply.timestamp.toLocaleString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Typography>
                    </Box>
                    <Paper
                      sx={{
                        p: 1.5,
                        bgcolor: reply.author.type === 'admin' ? '#E3F2FD' : '#F5F5F5',
                      }}
                    >
                      <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                        {reply.message}
                      </Typography>
                    </Paper>
                  </Box>
                </Box>
                {index < grievance.conversation.length - 1 && (
                  <Divider sx={{ my: 2 }} />
                )}
              </Box>
            ))}
          </Box>
        </Paper>

        {/* Reply Box */}
        {grievance.status !== 'closed' && (
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
              Add Reply
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="Type your response here..."
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              sx={{ mt: 1 }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<AttachFileIcon />}
                size="small"
                sx={{ textTransform: 'none' }}
              >
                Attach File
                <input type="file" hidden multiple onChange={handleFileChange} />
              </Button>
              <Button
                variant="contained"
                endIcon={<SendIcon />}
                onClick={handleSendReply}
                disabled={!replyMessage.trim()}
                sx={{ textTransform: 'none' }}
              >
                Send Reply
              </Button>
            </Box>
            {replyAttachments.length > 0 && (
              <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {replyAttachments.map((file, index) => (
                  <Chip
                    key={index}
                    label={file.name}
                    onDelete={() =>
                      setReplyAttachments(replyAttachments.filter((_, i) => i !== index))
                    }
                    size="small"
                  />
                ))}
              </Box>
            )}
          </Paper>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1 }}>
        {/* Status Change */}
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Change Status</InputLabel>
          <Select
            value={newStatus}
            label="Change Status"
            onChange={(e) => setNewStatus(e.target.value as GrievanceStatus)}
          >
            <MenuItem value="new">New</MenuItem>
            <MenuItem value="in_progress">In Progress</MenuItem>
            <MenuItem value="resolved">Resolved</MenuItem>
            <MenuItem value="closed">Closed</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant="outlined"
          size="small"
          onClick={handleStatusChange}
          disabled={!newStatus}
          sx={{ textTransform: 'none' }}
        >
          Update Status
        </Button>

        <Box sx={{ flex: 1 }} />

        {/* Action Buttons */}
        {!grievance.assignedTo && (
          <Button
            variant="outlined"
            startIcon={<AssignmentIcon />}
            onClick={() => onAssign(grievance.id)}
            sx={{ textTransform: 'none' }}
          >
            Assign
          </Button>
        )}
        <Button
          variant="outlined"
          color="warning"
          startIcon={<EscalateIcon />}
          onClick={() => onEscalate(grievance.id)}
          sx={{ textTransform: 'none' }}
        >
          Escalate
        </Button>
        <Button onClick={onClose} variant="contained" sx={{ textTransform: 'none' }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
