// Grievance and Support Ticket Types

export type GrievanceStatus = 'new' | 'in_progress' | 'resolved' | 'closed';

export type GrievancePriority = 'low' | 'medium' | 'high' | 'critical';

export type GrievanceCategory = 
  | 'technical' 
  | 'billing' 
  | 'emergency_issue' 
  | 'partner_issue' 
  | 'other';

export type SubmitterType = 'user' | 'partner';

export interface Grievance {
  id: string;
  ticketId: string;
  subject: string;
  description: string;
  category: GrievanceCategory;
  priority: GrievancePriority;
  status: GrievanceStatus;
  submitter: {
    id: string;
    name: string;
    email: string;
    phone: string;
    type: SubmitterType;
  };
  assignedTo: {
    id: string;
    name: string;
    email: string;
    department: string;
  } | null;
  attachments: GrievanceAttachment[];
  conversation: GrievanceReply[];
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  resolution?: string;
  tags?: string[];
}

export interface GrievanceAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: Date;
}

export interface GrievanceReply {
  id: string;
  author: {
    id: string;
    name: string;
    type: 'admin' | 'user' | 'partner';
  };
  message: string;
  attachments?: GrievanceAttachment[];
  timestamp: Date;
  isInternal?: boolean;
}

export interface GrievanceStats {
  totalOpen: number;
  resolvedToday: number;
  avgResolutionTime: string;
  criticalIssues: number;
}

export interface GrievanceFilter {
  status?: GrievanceStatus | 'all';
  priority?: GrievancePriority | 'all';
  category?: GrievanceCategory | 'all';
  dateRange?: {
    start: Date;
    end: Date;
  };
  search?: string;
}

export interface GrievanceFormData {
  submitterId: string;
  submitterType: SubmitterType;
  category: GrievanceCategory;
  priority: GrievancePriority;
  subject: string;
  description: string;
  attachments?: File[];
}

export interface AssignmentData {
  grievanceId: string;
  assigneeId: string;
  note?: string;
}
