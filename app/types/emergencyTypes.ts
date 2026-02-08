// Emergency Types and Interfaces

export type EmergencyPriority = 'critical' | 'high' | 'medium' | 'low';

export type EmergencyStatus = 'active' | 'in_progress' | 'resolved' | 'cancelled' | 'pending';

export type EmergencyType = 
  | 'medical'
  | 'fire'
  | 'accident'
  | 'natural_disaster'
  | 'crime'
  | 'missing_person'
  | 'infrastructure'
  | 'other';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface EmergencyReporter {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string | null;
}

export interface EmergencyAssignee {
  id: string;
  name: string;
  role: string;
  phone?: string;
  team?: string;
}

export interface Emergency {
  id: string;
  title: string;
  description: string;
  location: string;
  coordinates: Coordinates;
  priority: EmergencyPriority;
  status: EmergencyStatus;
  type: EmergencyType;
  reportedBy: EmergencyReporter;
  assignedTo: EmergencyAssignee | null;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  estimatedResponseTime: number | null;
  actualResponseTime?: number;
  attachments?: string[];
  notes?: EmergencyNote[];
  timeline?: EmergencyTimelineEvent[];
}

export interface EmergencyNote {
  id: string;
  emergencyId: string;
  content: string;
  createdBy: {
    id: string;
    name: string;
    role: string;
  };
  createdAt: Date;
}

export interface EmergencyTimelineEvent {
  id: string;
  emergencyId: string;
  event: string;
  description?: string;
  timestamp: Date;
  user?: {
    id: string;
    name: string;
  };
}

export interface EmergencyStats {
  total: number;
  active: number;
  resolved: number;
  critical: number;
  averageResponseTime: number;
  byType: Record<EmergencyType, number>;
  byPriority: Record<EmergencyPriority, number>;
}

export interface EmergencyFilter {
  status?: EmergencyStatus[];
  priority?: EmergencyPriority[];
  type?: EmergencyType[];
  dateFrom?: Date;
  dateTo?: Date;
  location?: string;
  assignedTo?: string;
}

export interface QRAlert {
  id: string;
  qrCode: string;
  location: string;
  coordinates: Coordinates;
  scannedBy: {
    id: string;
    name: string;
    phone: string;
  };
  alertType: 'emergency' | 'safety' | 'info' | 'help';
  message: string;
  status: 'active' | 'resolved' | 'cancelled';
  createdAt: Date;
  respondedAt: Date | null;
  responder?: {
    id: string;
    name: string;
    role: string;
  };
  attachments?: string[];
}
