import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import type {
  DashboardStats,
  Emergency,
  QRAlert,
  Partner,
  PaymentTransaction,
  Banner,
  BannerCreate,
  BannerUpdate,
  Notification,
  GrievanceTicket,
} from '@/app/types';

// Import mock data (for now)
import { mockDashboardStats, mockEmergencies, mockBanners } from '@/app/utils/mockData';
import { mockQRAlerts } from '@/app/lib/qrAlerts';
import { mockPartners } from '@/app/lib/partners';
import { mockTransactions } from '@/app/lib/payments';
import { mockNotifications } from '@/app/lib/notifications';
import { mockGrievances } from '@/app/lib/grievances';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Handle specific status codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            window.location.href = '/login';
          }
          break;
        case 403:
          console.error('Access forbidden');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error('An error occurred:', error.response.data?.message || error.message);
      }
    } else if (error.request) {
      console.error('No response from server');
    } else {
      console.error('Request error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Helper to simulate API delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================================================
// DASHBOARD API
// ============================================================================

export const dashboardAPI = {
  getStats: async (): Promise<DashboardStats> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/dashboard/stats').then(res => res.data);
    return mockDashboardStats;
  },

  getChartData: async (type: 'incidents' | 'revenue', period: string = '7d') => {
    await delay();
    // TODO: Replace with real API call
    // return api.get(`/dashboard/charts/${type}?period=${period}`).then(res => res.data);
    
    // Mock chart data
    if (type === 'incidents') {
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [12, 19, 15, 22, 18, 25, 20],
      };
    } else {
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [2400, 1398, 9800, 3908, 4800, 3800, 4300],
      };
    }
  },
};

// ============================================================================
// EMERGENCY API
// ============================================================================

export const emergencyAPI = {
  getEmergencies: async (filters?: {
    status?: string;
    severity?: string;
    type?: string;
  }): Promise<Emergency[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/emergencies', { params: filters }).then(res => res.data);
    return mockEmergencies;
  },

  getDetails: async (id: string): Promise<Emergency> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get(`/emergencies/${id}`).then(res => res.data);
    const emergency = mockEmergencies.find((e) => e.id === id);
    if (!emergency) throw new Error('Emergency not found');
    return emergency;
  },

  escalate: async (id: string, reason: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/emergencies/${id}/escalate`, { reason }).then(res => res.data);
    return { success: true, message: 'Emergency escalated successfully' };
  },

  resolve: async (id: string, resolution: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/emergencies/${id}/resolve`, { resolution }).then(res => res.data);
    return { success: true, message: 'Emergency resolved successfully' };
  },

  updateStatus: async (id: string, status: string): Promise<{ success: boolean }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.patch(`/emergencies/${id}/status`, { status }).then(res => res.data);
    return { success: true };
  },
};

// ============================================================================
// QR ALERT API
// ============================================================================

export const qrAlertAPI = {
  getAlerts: async (filters?: { type?: string; status?: string }): Promise<QRAlert[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/qr-alerts', { params: filters }).then(res => res.data);
    return mockQRAlerts;
  },

  resolveAlert: async (
    id: string,
    resolution: string,
    actionTaken: string
  ): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/qr-alerts/${id}/resolve`, { resolution, actionTaken }).then(res => res.data);
    return { success: true, message: 'Alert resolved successfully' };
  },

  getDetails: async (id: string): Promise<QRAlert> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get(`/qr-alerts/${id}`).then(res => res.data);
    const alert = mockQRAlerts.find((a) => a.id === id);
    if (!alert) throw new Error('Alert not found');
    return alert;
  },
};

// ============================================================================
// PARTNER API
// ============================================================================

export const partnerAPI = {
  getPartners: async (filters?: { status?: string; tier?: string }): Promise<Partner[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/partners', { params: filters }).then(res => res.data);
    return mockPartners;
  },

  createPartner: async (data: Partial<Partner>): Promise<{ success: boolean; partner: Partner }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post('/partners', data).then(res => res.data);
    const newPartner: Partner = {
      id: `prt-${Date.now()}`,
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      businessName: data.businessName || '',
      businessType: data.businessType || '',
      address: data.address || '',
      city: data.city || '',
      state: data.state || '',
      pincode: data.pincode || '',
      status: 'pending',
      tier: 'bronze',
      joinedDate: new Date(),
      totalRevenue: 0,
      commissionRate: 5,
      activeUsers: 0,
      documents: [],
    };
    return { success: true, partner: newPartner };
  },

  updatePartner: async (
    id: string,
    data: Partial<Partner>
  ): Promise<{ success: boolean; partner: Partner }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.put(`/partners/${id}`, data).then(res => res.data);
    const partner = mockPartners.find((p) => p.id === id);
    if (!partner) throw new Error('Partner not found');
    return { success: true, partner: { ...partner, ...data } };
  },

  approvePartner: async (id: string, tier: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/partners/${id}/approve`, { tier }).then(res => res.data);
    return { success: true, message: 'Partner approved successfully' };
  },

  rejectPartner: async (id: string, reason: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/partners/${id}/reject`, { reason }).then(res => res.data);
    return { success: true, message: 'Partner rejected' };
  },
};

// ============================================================================
// PAYMENT API
// ============================================================================

export const paymentAPI = {
  getTransactions: async (filters?: {
    status?: string;
    type?: string;
  }): Promise<PaymentTransaction[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/payments/transactions', { params: filters }).then(res => res.data);
    return mockTransactions;
  },

  approvePayment: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/payments/${id}/approve`).then(res => res.data);
    return { success: true, message: 'Payment approved successfully' };
  },

  rejectPayment: async (id: string, reason: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/payments/${id}/reject`, { reason }).then(res => res.data);
    return { success: true, message: 'Payment rejected' };
  },

  getWalletBalance: async (userId: string): Promise<{ balance: number; currency: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get(`/payments/wallet/${userId}`).then(res => res.data);
    return { balance: 12450.5, currency: 'INR' };
  },
};

// ============================================================================
// BANNER API
// ============================================================================

const normalizeBanner = (banner: any): Banner => {
  const startDate = banner.startDate ? new Date(banner.startDate) : new Date();
  const endDate = banner.endDate
    ? new Date(banner.endDate)
    : new Date(startDate.getTime() + 7 * 24 * 60 * 60 * 1000);
  const impressions = banner.analytics?.impressions ?? banner.impressions ?? 0;
  const clicks = banner.analytics?.clicks ?? banner.clicks ?? 0;
  const ctr = banner.analytics?.ctr ?? (impressions > 0 ? (clicks / impressions) * 100 : 0);

  return {
    id: banner.id ?? `bnr-${Date.now()}`,
    title: banner.title ?? '',
    description: banner.description ?? '',
    imageUrl: banner.imageUrl ?? banner.image ?? '',
    mobileImageUrl: banner.mobileImageUrl,
    type: banner.type ?? 'promotional',
    position: banner.position ?? 'top',
    displayType: banner.displayType ?? 'carousel',
    targetUrl: banner.targetUrl,
    targetUrlNewTab: banner.targetUrlNewTab ?? false,
    buttonText: banner.buttonText,
    backgroundColor: banner.backgroundColor,
    textColor: banner.textColor,
    priority: banner.priority ?? 0,
    startDate,
    endDate,
    status: banner.status ?? 'active',
    targeting: banner.targeting,
    analytics: {
      impressions,
      clicks,
      conversions: banner.analytics?.conversions,
      ctr,
      uniqueViews: banner.analytics?.uniqueViews ?? impressions,
      viewsByDate: banner.analytics?.viewsByDate,
      clicksByDate: banner.analytics?.clicksByDate,
      deviceBreakdown: banner.analytics?.deviceBreakdown,
      locationBreakdown: banner.analytics?.locationBreakdown,
    },
    createdBy: banner.createdBy ?? { id: 'system', name: 'System' },
    createdAt: banner.createdAt ? new Date(banner.createdAt) : new Date(),
    updatedAt: banner.updatedAt ? new Date(banner.updatedAt) : new Date(),
    publishedAt: banner.publishedAt ? new Date(banner.publishedAt) : undefined,
  };
};

export const bannerAPI = {
  getBanners: async (): Promise<Banner[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/banners').then(res => res.data);
    return mockBanners.map(normalizeBanner);
  },

  createBanner: async (data: Partial<BannerCreate>): Promise<{ success: boolean; banner: Banner }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post('/banners', data).then(res => res.data);
    const newBanner = normalizeBanner({
      ...data,
      id: `bnr-${Date.now()}`,
      status: 'draft',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { success: true, banner: newBanner };
  },

  updateBanner: async (id: string, data: BannerUpdate): Promise<{ success: boolean; banner: Banner }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.put(`/banners/${id}`, data).then(res => res.data);
    const banner = mockBanners.find((b) => b.id === id);
    if (!banner) throw new Error('Banner not found');
    return { success: true, banner: normalizeBanner({ ...banner, ...data, updatedAt: new Date() }) };
  },

  deleteBanner: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.delete(`/banners/${id}`).then(res => res.data);
    return { success: true, message: 'Banner deleted successfully' };
  },
};

// ============================================================================
// NOTIFICATION API
// ============================================================================

export const notificationAPI = {
  getNotifications: async (limit: number = 50): Promise<Notification[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/notifications', { params: { limit } }).then(res => res.data);
    return mockNotifications;
  },

  markAsRead: async (id: string): Promise<{ success: boolean }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.patch(`/notifications/${id}/read`).then(res => res.data);
    return { success: true };
  },

  markAllAsRead: async (): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post('/notifications/read-all').then(res => res.data);
    return { success: true, message: 'All notifications marked as read' };
  },
};

// ============================================================================
// GRIEVANCE API
// ============================================================================

export const grievanceAPI = {
  getGrievances: async (filters?: {
    status?: string;
    priority?: string;
    category?: string;
  }): Promise<GrievanceTicket[]> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/grievances', { params: filters }).then(res => res.data);
    return mockGrievances;
  },

  createGrievance: async (data: any): Promise<{ success: boolean; grievance: GrievanceTicket }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post('/grievances', data).then(res => res.data);
    const newGrievance: GrievanceTicket = {
      id: `grv-${Date.now()}`,
      ticketId: `TKT-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      subject: data.subject,
      description: data.description,
      category: data.category,
      priority: data.priority,
      status: 'new',
      submitter: {
        id: data.submitterId || 'user-001',
        name: 'New User',
        email: 'user@example.com',
        phone: '+91 98765 43210',
        type: data.submitterType || 'user',
      },
      assignedTo: null,
      attachments: [],
      conversation: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return { success: true, grievance: newGrievance };
  },

  updateGrievance: async (
    id: string,
    data: Partial<GrievanceTicket>
  ): Promise<{ success: boolean; grievance: GrievanceTicket }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.put(`/grievances/${id}`, data).then(res => res.data);
    const grievance = mockGrievances.find((g) => g.id === id);
    if (!grievance) throw new Error('Grievance not found');
    return { success: true, grievance: { ...grievance, ...data } };
  },

  assignGrievance: async (id: string, assigneeId: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/grievances/${id}/assign`, { assigneeId }).then(res => res.data);
    return { success: true, message: 'Grievance assigned successfully' };
  },

  addReply: async (id: string, message: string): Promise<{ success: boolean; message: string }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post(`/grievances/${id}/reply`, { message }).then(res => res.data);
    return { success: true, message: 'Reply added successfully' };
  },
};

// ============================================================================
// AUTH API
// ============================================================================

export const authAPI = {
  login: async (email: string, password: string): Promise<{ token: string; user: any }> => {
    await delay(1000);
    // TODO: Replace with real API call
    // return api.post('/auth/login', { email, password }).then(res => res.data);
    
    // Mock login - accept any credentials for now
    return {
      token: `mock-token-${Date.now()}`,
      user: {
        id: 'admin-001',
        name: 'Admin User',
        email: email,
        role: 'admin',
        avatar: '',
      },
    };
  },

  logout: async (): Promise<{ success: boolean }> => {
    await delay();
    // TODO: Replace with real API call
    // return api.post('/auth/logout').then(res => res.data);
    return { success: true };
  },

  getCurrentUser: async (): Promise<any> => {
    await delay();
    // TODO: Replace with real API call
    // return api.get('/auth/me').then(res => res.data);
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    throw new Error('Not authenticated');
  },
};

export default api;
