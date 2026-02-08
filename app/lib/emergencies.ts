export type EmergencyStatus = 'active' | 'resolved' | 'escalated' | 'pending';
export type EmergencyType = 'accident' | 'medical' | 'child_alert' | 'fire' | 'natural_disaster' | 'violence' | 'other';
export type EmergencyPriority = 'critical' | 'high' | 'medium' | 'low';

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary?: boolean;
}

export interface AssignedService {
  id: string;
  type: 'volunteer' | 'ambulance' | 'police' | 'fire';
  name: string;
  contactNumber: string;
  assignedAt: Date;
  eta?: string;
  status: 'assigned' | 'en_route' | 'on_scene' | 'completed';
}

export interface TimelineEntry {
  id: string;
  timestamp: Date;
  action: string;
  performer: string;
  notes?: string;
}

export interface Emergency {
  id: string;
  type: EmergencyType;
  status: EmergencyStatus;
  priority: EmergencyPriority;
  location: {
    address: string;
    district: string;
    coordinates?: { lat: number; lng: number };
  };
  reporter: {
    name: string;
    phone: string;
    relationship: string;
  };
  familyContacts: EmergencyContact[];
  assignedServices: AssignedService[];
  description: string;
  timeReported: Date;
  timeResolved?: Date;
  timeline: TimelineEntry[];
  responseTime?: number; // in minutes
  escalationReason?: string;
}

// Mock emergency data
export const mockEmergencies: Emergency[] = [
  {
    id: 'EMG-2026-001',
    type: 'medical',
    status: 'active',
    priority: 'critical',
    location: {
      address: '123 MG Road, Sector 21',
      district: 'Central Delhi',
      coordinates: { lat: 28.6139, lng: 77.2090 },
    },
    reporter: {
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      relationship: 'Husband',
    },
    familyContacts: [
      {
        id: 'c1',
        name: 'Rajesh Kumar',
        relationship: 'Husband',
        phone: '+91 98765 43210',
        isPrimary: true,
      },
      {
        id: 'c2',
        name: 'Dr. Sharma',
        relationship: 'Family Doctor',
        phone: '+91 98765 11111',
      },
    ],
    assignedServices: [
      {
        id: 's1',
        type: 'ambulance',
        name: 'Max Hospital Ambulance',
        contactNumber: '+91 98765 00001',
        assignedAt: new Date(Date.now() - 8 * 60 * 1000),
        eta: '5 mins',
        status: 'en_route',
      },
      {
        id: 's2',
        type: 'volunteer',
        name: 'Priya Sharma',
        contactNumber: '+91 98765 00002',
        assignedAt: new Date(Date.now() - 10 * 60 * 1000),
        status: 'on_scene',
      },
    ],
    description: 'Elderly patient collapsed, chest pain, breathing difficulty',
    timeReported: new Date(Date.now() - 12 * 60 * 1000), // 12 mins ago
    timeline: [
      {
        id: 't1',
        timestamp: new Date(Date.now() - 12 * 60 * 1000),
        action: 'Emergency reported',
        performer: 'Rajesh Kumar',
        notes: 'Reported via mobile app',
      },
      {
        id: 't2',
        timestamp: new Date(Date.now() - 10 * 60 * 1000),
        action: 'Volunteer assigned',
        performer: 'System',
        notes: 'Priya Sharma assigned',
      },
      {
        id: 't3',
        timestamp: new Date(Date.now() - 8 * 60 * 1000),
        action: 'Ambulance dispatched',
        performer: 'System',
        notes: 'Max Hospital Ambulance dispatched',
      },
      {
        id: 't4',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        action: 'Volunteer on scene',
        performer: 'Priya Sharma',
        notes: 'Providing first aid, vitals stable',
      },
    ],
  },
  {
    id: 'EMG-2026-002',
    type: 'child_alert',
    status: 'active',
    priority: 'high',
    location: {
      address: 'Nehru Park, Sector 14',
      district: 'South Delhi',
      coordinates: { lat: 28.5494, lng: 77.2001 },
    },
    reporter: {
      name: 'Sunita Verma',
      phone: '+91 98765 43211',
      relationship: 'Mother',
    },
    familyContacts: [
      {
        id: 'c3',
        name: 'Sunita Verma',
        relationship: 'Mother',
        phone: '+91 98765 43211',
        isPrimary: true,
      },
      {
        id: 'c4',
        name: 'Amit Verma',
        relationship: 'Father',
        phone: '+91 98765 43212',
      },
    ],
    assignedServices: [
      {
        id: 's3',
        type: 'police',
        name: 'PCR Van 214',
        contactNumber: '+91 98765 00003',
        assignedAt: new Date(Date.now() - 15 * 60 * 1000),
        status: 'en_route',
        eta: '3 mins',
      },
      {
        id: 's4',
        type: 'volunteer',
        name: 'Rakesh Singh',
        contactNumber: '+91 98765 00004',
        assignedAt: new Date(Date.now() - 20 * 60 * 1000),
        status: 'on_scene',
      },
    ],
    description: 'Child missing since 30 minutes, last seen near park entrance',
    timeReported: new Date(Date.now() - 25 * 60 * 1000), // 25 mins ago
    timeline: [
      {
        id: 't5',
        timestamp: new Date(Date.now() - 25 * 60 * 1000),
        action: 'Child alert registered',
        performer: 'Sunita Verma',
        notes: '7-year-old boy, wearing blue shirt',
      },
      {
        id: 't6',
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
        action: 'Volunteer assigned',
        performer: 'System',
        notes: 'Rakesh Singh assigned and searching',
      },
      {
        id: 't7',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        action: 'Police informed',
        performer: 'System',
        notes: 'PCR Van dispatched',
      },
    ],
  },
  {
    id: 'EMG-2026-003',
    type: 'accident',
    status: 'escalated',
    priority: 'critical',
    location: {
      address: 'NH-8, Near Gurgaon Toll Plaza',
      district: 'Gurgaon',
      coordinates: { lat: 28.4089, lng: 77.0320 },
    },
    reporter: {
      name: 'Anonymous',
      phone: '+91 98765 43213',
      relationship: 'Witness',
    },
    familyContacts: [],
    assignedServices: [
      {
        id: 's5',
        type: 'ambulance',
        name: 'Fortis Hospital Ambulance',
        contactNumber: '+91 98765 00005',
        assignedAt: new Date(Date.now() - 45 * 60 * 1000),
        status: 'on_scene',
      },
      {
        id: 's6',
        type: 'police',
        name: 'Traffic Police',
        contactNumber: '+91 98765 00006',
        assignedAt: new Date(Date.now() - 40 * 60 * 1000),
        status: 'on_scene',
      },
      {
        id: 's7',
        type: 'fire',
        name: 'Fire Brigade Unit 3',
        contactNumber: '+91 98765 00007',
        assignedAt: new Date(Date.now() - 35 * 60 * 1000),
        status: 'on_scene',
      },
    ],
    description: 'Multi-vehicle collision, 3 cars involved, fire hazard',
    timeReported: new Date(Date.now() - 50 * 60 * 1000), // 50 mins ago
    escalationReason: 'Multiple casualties, requires additional medical support',
    timeline: [
      {
        id: 't8',
        timestamp: new Date(Date.now() - 50 * 60 * 1000),
        action: 'Accident reported',
        performer: 'Anonymous',
        notes: 'Multiple vehicles involved',
      },
      {
        id: 't9',
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        action: 'Ambulance dispatched',
        performer: 'System',
      },
      {
        id: 't10',
        timestamp: new Date(Date.now() - 40 * 60 * 1000),
        action: 'Police dispatched',
        performer: 'System',
      },
      {
        id: 't11',
        timestamp: new Date(Date.now() - 35 * 60 * 1000),
        action: 'Fire brigade dispatched',
        performer: 'System',
        notes: 'Fire hazard reported',
      },
      {
        id: 't12',
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
        action: 'Escalated to district admin',
        performer: 'Admin User',
        notes: 'Multiple casualties, requires additional support',
      },
    ],
  },
  {
    id: 'EMG-2026-004',
    type: 'fire',
    status: 'active',
    priority: 'critical',
    location: {
      address: 'Green Valley Apartments, Tower B',
      district: 'Noida',
      coordinates: { lat: 28.5355, lng: 77.3910 },
    },
    reporter: {
      name: 'Security Guard',
      phone: '+91 98765 43214',
      relationship: 'Security Staff',
    },
    familyContacts: [],
    assignedServices: [
      {
        id: 's8',
        type: 'fire',
        name: 'Fire Station Sector 62',
        contactNumber: '+91 98765 00008',
        assignedAt: new Date(Date.now() - 6 * 60 * 1000),
        status: 'en_route',
        eta: '2 mins',
      },
      {
        id: 's9',
        type: 'ambulance',
        name: 'Apollo Ambulance',
        contactNumber: '+91 98765 00009',
        assignedAt: new Date(Date.now() - 5 * 60 * 1000),
        status: 'en_route',
        eta: '4 mins',
      },
    ],
    description: 'Fire on 5th floor, smoke visible, residents evacuating',
    timeReported: new Date(Date.now() - 8 * 60 * 1000), // 8 mins ago
    timeline: [
      {
        id: 't13',
        timestamp: new Date(Date.now() - 8 * 60 * 1000),
        action: 'Fire emergency reported',
        performer: 'Security Guard',
        notes: 'Fire alarm activated',
      },
      {
        id: 't14',
        timestamp: new Date(Date.now() - 6 * 60 * 1000),
        action: 'Fire brigade dispatched',
        performer: 'System',
      },
      {
        id: 't15',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        action: 'Ambulance dispatched',
        performer: 'System',
      },
    ],
  },
  {
    id: 'EMG-2026-005',
    type: 'medical',
    status: 'resolved',
    priority: 'medium',
    location: {
      address: '45 Lajpat Nagar, Block C',
      district: 'South Delhi',
      coordinates: { lat: 28.5677, lng: 77.2430 },
    },
    reporter: {
      name: 'Meera Kapoor',
      phone: '+91 98765 43215',
      relationship: 'Daughter',
    },
    familyContacts: [
      {
        id: 'c5',
        name: 'Meera Kapoor',
        relationship: 'Daughter',
        phone: '+91 98765 43215',
        isPrimary: true,
      },
    ],
    assignedServices: [
      {
        id: 's10',
        type: 'volunteer',
        name: 'Dr. Anita Desai',
        contactNumber: '+91 98765 00010',
        assignedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        status: 'completed',
      },
    ],
    description: 'Elderly patient needs medication assistance',
    timeReported: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    timeResolved: new Date(Date.now() - 30 * 60 * 1000), // 30 mins ago
    responseTime: 15,
    timeline: [
      {
        id: 't16',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        action: 'Medical assistance requested',
        performer: 'Meera Kapoor',
      },
      {
        id: 't17',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 - 45 * 60 * 1000),
        action: 'Volunteer doctor assigned',
        performer: 'System',
      },
      {
        id: 't18',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        action: 'Volunteer arrived',
        performer: 'Dr. Anita Desai',
      },
      {
        id: 't19',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        action: 'Case resolved',
        performer: 'Dr. Anita Desai',
        notes: 'Medication provided, patient stable',
      },
    ],
  },
  {
    id: 'EMG-2026-006',
    type: 'medical',
    status: 'resolved',
    priority: 'high',
    location: {
      address: 'Connaught Place, Block A',
      district: 'Central Delhi',
      coordinates: { lat: 28.6315, lng: 77.2167 },
    },
    reporter: {
      name: 'Rahul Gupta',
      phone: '+91 98765 43216',
      relationship: 'Brother',
    },
    familyContacts: [
      {
        id: 'c6',
        name: 'Rahul Gupta',
        relationship: 'Brother',
        phone: '+91 98765 43216',
        isPrimary: true,
      },
    ],
    assignedServices: [
      {
        id: 's11',
        type: 'ambulance',
        name: 'AIIMS Ambulance',
        contactNumber: '+91 98765 00011',
        assignedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
        status: 'completed',
      },
    ],
    description: 'Sudden allergic reaction, difficulty breathing',
    timeReported: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    timeResolved: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    responseTime: 8,
    timeline: [
      {
        id: 't20',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        action: 'Emergency reported',
        performer: 'Rahul Gupta',
      },
      {
        id: 't21',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000 - 52 * 60 * 1000),
        action: 'Ambulance dispatched',
        performer: 'System',
      },
      {
        id: 't22',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        action: 'Patient transported to AIIMS',
        performer: 'Ambulance Staff',
      },
      {
        id: 't23',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        action: 'Case resolved',
        performer: 'Hospital Staff',
        notes: 'Patient treated and stable',
      },
    ],
  },
];

// Utility functions
export const getEmergencyTypeLabel = (type: EmergencyType): string => {
  const labels: Record<EmergencyType, string> = {
    accident: 'Accident',
    medical: 'Medical Emergency',
    child_alert: 'Child Alert',
    fire: 'Fire Emergency',
    natural_disaster: 'Natural Disaster',
    violence: 'Violence/Crime',
    other: 'Other',
  };
  return labels[type];
};

export const getStatusColor = (status: EmergencyStatus): 'error' | 'success' | 'warning' | 'default' => {
  const colors: Record<EmergencyStatus, 'error' | 'success' | 'warning' | 'default'> = {
    active: 'error',
    resolved: 'success',
    escalated: 'warning',
    pending: 'default',
  };
  return colors[status];
};

export const getPriorityColor = (priority: EmergencyPriority): 'error' | 'warning' | 'info' | 'success' => {
  const colors: Record<EmergencyPriority, 'error' | 'warning' | 'info' | 'success'> = {
    critical: 'error',
    high: 'warning',
    medium: 'info',
    low: 'success',
  };
  return colors[priority];
};

export const formatResponseTime = (minutes?: number): string => {
  if (!minutes) return 'N/A';
  if (minutes < 60) return `${minutes} mins`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

export const calculateResponseTime = (emergency: Emergency): number | undefined => {
  if (emergency.responseTime) return emergency.responseTime;
  if (emergency.status === 'resolved' && emergency.timeResolved) {
    return Math.floor((emergency.timeResolved.getTime() - emergency.timeReported.getTime()) / (1000 * 60));
  }
  return undefined;
};

export const getTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} min${diffInMinutes > 1 ? 's' : ''} ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
};
