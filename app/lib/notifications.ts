export type NotificationType = 'emergency' | 'qr_scan' | 'partner_request' | 'system' | 'payment' | 'report';
export type NotificationPriority = 'high' | 'medium' | 'low';

export interface Notification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: Record<string, string | number | boolean>;
}

// Mock notification data
export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'emergency',
    priority: 'high',
    title: 'Critical Emergency Alert',
    message: 'Medical emergency reported at Sector 21, immediate response required',
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    read: false,
    actionUrl: '/emergencies',
    actionLabel: 'View Emergency',
  },
  {
    id: '2',
    type: 'qr_scan',
    priority: 'medium',
    title: 'New QR Code Scan',
    message: 'QR code scanned at Blood Bank Station Alpha by user #4523',
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    read: false,
    actionUrl: '/qr-alerts',
    actionLabel: 'View Details',
  },
  {
    id: '3',
    type: 'partner_request',
    priority: 'medium',
    title: 'New Partner Registration',
    message: 'City Hospital has requested partnership approval',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    read: false,
    actionUrl: '/partners',
    actionLabel: 'Review Request',
  },
  {
    id: '4',
    type: 'system',
    priority: 'low',
    title: 'System Update Complete',
    message: 'Platform updated to version 2.5.1 with security improvements',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    read: true,
    actionUrl: '/dashboard',
    actionLabel: 'View Changelog',
  },
  {
    id: '5',
    type: 'payment',
    priority: 'high',
    title: 'Wallet Settlement Pending',
    message: 'Partner wallet settlement of ₹45,230 requires approval',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    read: false,
    actionUrl: '/payments',
    actionLabel: 'Process Payment',
  },
  {
    id: '6',
    type: 'emergency',
    priority: 'high',
    title: 'Emergency Resolved',
    message: 'Medical emergency at Sector 21 has been successfully resolved',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    read: true,
    actionUrl: '/emergencies',
    actionLabel: 'View Report',
  },
  {
    id: '7',
    type: 'qr_scan',
    priority: 'low',
    title: 'QR Scan Alert',
    message: '3 new QR code scans detected in the last hour',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    read: true,
    actionUrl: '/qr-alerts',
    actionLabel: 'View All',
  },
  {
    id: '8',
    type: 'report',
    priority: 'medium',
    title: 'Weekly Report Generated',
    message: 'Your weekly analytics report is ready for review',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    read: true,
    actionUrl: '/reports',
    actionLabel: 'Download Report',
  },
  {
    id: '9',
    type: 'partner_request',
    priority: 'medium',
    title: 'Partner Approved',
    message: 'Community Health Center has been approved as a partner',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    read: true,
    actionUrl: '/partners',
    actionLabel: 'View Partner',
  },
  {
    id: '10',
    type: 'system',
    priority: 'low',
    title: 'Scheduled Maintenance',
    message: 'System maintenance scheduled for this weekend from 2 AM to 4 AM',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    read: true,
  },
  {
    id: '11',
    type: 'emergency',
    priority: 'high',
    title: 'Fire Emergency Alert',
    message: 'Fire reported at commercial building, emergency services dispatched',
    timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    read: true,
    actionUrl: '/emergencies',
    actionLabel: 'View Details',
  },
  {
    id: '12',
    type: 'payment',
    priority: 'medium',
    title: 'Payment Processed',
    message: 'Partner payment of ₹32,500 has been successfully processed',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    read: true,
    actionUrl: '/payments',
    actionLabel: 'View Transaction',
  },
];

// Utility function to format time ago
export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'Just now';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
  }

  return date.toLocaleDateString();
};

// Get notification type label
export const getNotificationTypeLabel = (type: NotificationType): string => {
  const labels: Record<NotificationType, string> = {
    emergency: 'Emergency Alert',
    qr_scan: 'QR Scan',
    partner_request: 'Partner Request',
    system: 'System Alert',
    payment: 'Payment',
    report: 'Report',
  };
  return labels[type];
};
