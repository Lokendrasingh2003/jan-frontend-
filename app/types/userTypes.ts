// User Types and Interfaces

export type UserRole = 'admin' | 'volunteer' | 'user' | 'partner' | 'moderator';

export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export type VolunteerStatus = 'available' | 'on_duty' | 'offline' | 'busy';

export type PartnerType = 'hospital' | 'ngo' | 'government' | 'corporate' | 'individual';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string | null;
  role: UserRole;
  status: UserStatus;
  address?: Address;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  createdAt: Date;
  lastActive?: Date;
  preferences?: UserPreferences;
  stats?: UserStats;
}

export interface Address {
  street?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  language: string;
  emergencyAlerts: boolean;
  newsletter: boolean;
}

export interface UserStats {
  totalReports: number;
  resolvedReports: number;
  totalDonations: number;
  volunteeredHours?: number;
  rating?: number;
}

export interface Volunteer extends User {
  role: 'volunteer';
  volunteerStatus: VolunteerStatus;
  specialization: string[];
  certifications?: Certification[];
  availability: VolunteerAvailability;
  assignedEmergencies: number;
  completedEmergencies: number;
  rating: number;
  background_check_status: 'pending' | 'verified' | 'rejected';
}

export interface Certification {
  id: string;
  name: string;
  issuedBy: string;
  issuedDate: Date;
  expiryDate?: Date;
  certificateUrl?: string;
}

export interface VolunteerAvailability {
  status: VolunteerStatus;
  lastUpdated: Date;
  schedule?: {
    monday: TimeSlot[];
    tuesday: TimeSlot[];
    wednesday: TimeSlot[];
    thursday: TimeSlot[];
    friday: TimeSlot[];
    saturday: TimeSlot[];
    sunday: TimeSlot[];
  };
}

export interface TimeSlot {
  start: string; // HH:mm format
  end: string; // HH:mm format
}

export interface Partner {
  id: string;
  name: string;
  type: PartnerType;
  email: string;
  phone: string;
  address: string;
  status: 'active' | 'inactive' | 'pending';
  logo?: string;
  website?: string;
  description?: string;
  servicesOffered: string[];
  contactPerson: string;
  contactPersonPhone?: string;
  rating: number;
  totalCollaborations: number;
  joinedDate: Date;
  documentsVerified: boolean;
  certifications?: string[];
  operatingHours?: {
    weekdays: string;
    weekends: string;
  };
}

export interface Admin extends User {
  role: 'admin';
  permissions: Permission[];
  department?: string;
  employeeId?: string;
}

export interface Permission {
  module: string;
  actions: ('create' | 'read' | 'update' | 'delete')[];
}

export interface Grievance {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  reportedBy: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  assignedTo: {
    id: string;
    name: string;
    department: string;
  } | null;
  attachments: string[];
  createdAt: Date;
  updatedAt: Date;
  expectedResolution?: Date;
  resolvedAt?: Date;
  resolution?: string;
  feedback?: {
    rating: number;
    comment: string;
    submittedAt: Date;
  };
}
