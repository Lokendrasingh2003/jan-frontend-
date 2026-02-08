// Banner Types and Interfaces

export type BannerType = 
  | 'promotional'
  | 'informational'
  | 'alert'
  | 'announcement'
  | 'event'
  | 'offer';

export type BannerPosition = 
  | 'top'
  | 'middle'
  | 'bottom'
  | 'popup'
  | 'sidebar'
  | 'header'
  | 'footer';

export type BannerStatus = 
  | 'draft'
  | 'scheduled'
  | 'active'
  | 'paused'
  | 'expired'
  | 'archived';

export type BannerDisplayType = 
  | 'static'
  | 'carousel'
  | 'popup'
  | 'floating';

export interface Banner {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  mobileImageUrl?: string;
  type: BannerType;
  position: BannerPosition;
  displayType: BannerDisplayType;
  targetUrl?: string;
  targetUrlNewTab?: boolean;
  buttonText?: string;
  backgroundColor?: string;
  textColor?: string;
  priority: number;
  startDate: Date;
  endDate: Date;
  status: BannerStatus;
  targeting?: BannerTargeting;
  analytics: BannerAnalytics;
  createdBy: {
    id: string;
    name: string;
  };
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
}

export interface BannerTargeting {
  locations?: string[];
  userRoles?: string[];
  userSegments?: string[];
  devices?: ('mobile' | 'tablet' | 'desktop')[];
  scheduleType?: 'always' | 'custom';
  customSchedule?: {
    daysOfWeek?: number[]; // 0-6, where 0 is Sunday
    timeSlots?: {
      start: string; // HH:mm
      end: string; // HH:mm
    }[];
  };
}

export interface BannerAnalytics {
  impressions: number;
  clicks: number;
  conversions?: number;
  ctr: number; // Click-through rate
  uniqueViews: number;
  viewsByDate?: Record<string, number>;
  clicksByDate?: Record<string, number>;
  deviceBreakdown?: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
  locationBreakdown?: Record<string, number>;
}

export interface BannerCreate {
  title: string;
  description: string;
  imageUrl: string;
  mobileImageUrl?: string;
  type: BannerType;
  position: BannerPosition;
  displayType: BannerDisplayType;
  targetUrl?: string;
  targetUrlNewTab?: boolean;
  buttonText?: string;
  backgroundColor?: string;
  textColor?: string;
  priority?: number;
  startDate: Date;
  endDate: Date;
  targeting?: BannerTargeting;
}

export interface BannerUpdate extends Partial<BannerCreate> {
  status?: BannerStatus;
}

export interface BannerStats {
  total: number;
  active: number;
  scheduled: number;
  expired: number;
  totalImpressions: number;
  totalClicks: number;
  averageCtr: number;
  byType: Record<BannerType, number>;
  byPosition: Record<BannerPosition, number>;
  topPerformers: Banner[];
}

export interface CarouselBanner extends Banner {
  displayType: 'carousel';
  autoPlayInterval?: number; // in milliseconds
  transitionEffect?: 'slide' | 'fade' | 'zoom';
  showIndicators?: boolean;
  showNavigation?: boolean;
}

export interface PopupBanner extends Banner {
  displayType: 'popup';
  delayBeforeShow?: number; // in milliseconds
  showAgainAfter?: number; // in hours
  dismissible?: boolean;
  overlayOpacity?: number;
  maxWidth?: string;
  maxHeight?: string;
}
