// Notification Types and Interfaces

export type NotificationType = 
  | 'emergency'
  | 'grievance'
  | 'payment'
  | 'system'
  | 'alert'
  | 'announcement'
  | 'reminder';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export type NotificationStatus = 'unread' | 'read' | 'archived';

export type NotificationChannel = 'in_app' | 'email' | 'sms' | 'push';

export interface Notification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  status: NotificationStatus;
  title: string;
  message: string;
  description?: string;
  icon?: string;
  imageUrl?: string;
  actionUrl?: string;
  actionLabel?: string;
  sender?: NotificationSender;
  recipient: NotificationRecipient;
  channels: NotificationChannel[];
  metadata?: NotificationMetadata;
  createdAt: Date;
  readAt?: Date;
  expiresAt?: Date;
}

export interface NotificationSender {
  id: string;
  name: string;
  type: 'user' | 'system' | 'admin';
  avatar?: string;
}

export interface NotificationRecipient {
  id: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface NotificationMetadata {
  emergencyId?: string;
  grievanceId?: string;
  paymentId?: string;
  userId?: string;
  category?: string;
  customData?: Record<string, unknown>;
}

export interface NotificationPreferences {
  userId: string;
  channels: {
    email: boolean;
    sms: boolean;
    push: boolean;
    inApp: boolean;
  };
  types: {
    emergency: boolean;
    grievance: boolean;
    payment: boolean;
    system: boolean;
    alert: boolean;
    announcement: boolean;
    reminder: boolean;
  };
  emergencyRadius?: number; // in kilometers
  quietHours?: {
    enabled: boolean;
    start: string; // HH:mm
    end: string; // HH:mm
  };
}

export interface NotificationTemplate {
  id: string;
  name: string;
  type: NotificationType;
  subject: string;
  body: string;
  variables: string[];
  channels: NotificationChannel[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BulkNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  priority: NotificationPriority;
  recipients: {
    userIds?: string[];
    roles?: string[];
    locations?: string[];
    filters?: Record<string, unknown>;
  };
  channels: NotificationChannel[];
  scheduledFor?: Date;
  status: 'draft' | 'scheduled' | 'sent' | 'failed';
  totalRecipients: number;
  sentCount: number;
  failedCount: number;
  createdBy: {
    id: string;
    name: string;
  };
  createdAt: Date;
  sentAt?: Date;
}

export interface NotificationStats {
  total: number;
  unread: number;
  byType: Record<NotificationType, number>;
  byPriority: Record<NotificationPriority, number>;
  todayCount: number;
  weekCount: number;
}
