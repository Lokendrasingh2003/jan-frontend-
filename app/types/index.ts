// Central export file for all TypeScript types and interfaces

// Dashboard Types
export type {
  DashboardStats,
  KPI,
  ChartDataPoint,
  CategoryDistribution,
  DashboardChartData,
  ActivityLog,
  RecentActivity,
} from './dashboardTypes';

// Emergency Types
export type {
  EmergencyPriority,
  EmergencyStatus,
  EmergencyType,
  Coordinates,
  EmergencyReporter,
  EmergencyAssignee,
  Emergency,
  EmergencyNote,
  EmergencyTimelineEvent,
  EmergencyStats,
  EmergencyFilter,
  QRAlert,
} from './emergencyTypes';

// User Types
export type {
  UserRole,
  UserStatus,
  VolunteerStatus,
  PartnerType,
  User,
  Address,
  UserPreferences,
  UserStats,
  Volunteer,
  Certification,
  VolunteerAvailability,
  TimeSlot,
  Partner,
  Admin,
  Permission,
  Grievance,
} from './userTypes';

// Notification Types
export type {
  NotificationType,
  NotificationPriority,
  NotificationStatus,
  NotificationChannel,
  Notification,
  NotificationSender,
  NotificationRecipient,
  NotificationMetadata,
  NotificationPreferences,
  NotificationTemplate,
  BulkNotification,
  NotificationStats,
} from './notificationTypes';

// Banner Types
export type {
  BannerType,
  BannerPosition,
  BannerStatus,
  BannerDisplayType,
  Banner,
  BannerTargeting,
  BannerAnalytics,
  BannerCreate,
  BannerUpdate,
  BannerStats,
  CarouselBanner,
  PopupBanner,
} from './bannerTypes';

// Wallet/Payment Types
export type {
  PaymentStatus,
  PaymentMethod,
  TransactionType,
  Currency,
  Payment,
  PaymentParty,
  PaymentMetadata,
  Wallet,
  WalletTransaction,
  PaymentGateway,
  Refund,
  Donation,
  PaymentStats,
  PaymentFilter,
  PaymentCreate,
} from './walletTypes';

// Report Types
export type {
  DateRange,
  ExportFormat,
  EmergencyStats as ReportEmergencyStats,
  PartnerPerformance,
  FinancialSummary,
  ReportType,
} from './reportTypes';

// Grievance Types
export type {
  GrievanceStatus,
  GrievancePriority,
  GrievanceCategory,
  SubmitterType,
  Grievance as GrievanceTicket,
  GrievanceAttachment,
  GrievanceReply,
  GrievanceStats,
  GrievanceFilter,
  GrievanceFormData,
  AssignmentData,
} from './grievanceTypes';

