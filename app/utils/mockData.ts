// Mock data for development and testing

// Dashboard Stats Mock Data
export const mockDashboardStats = {
  totalUsers: 15234,
  activeEmergencies: 23,
  pendingGrievances: 156,
  totalVolunteers: 892,
  resolvedToday: 45,
  revenueThisMonth: 234567,
  qrScansToday: 1234,
  partnersActive: 67,
  userGrowth: 12.5,
  emergencyGrowth: -8.3,
  grievanceGrowth: 5.7,
  volunteerGrowth: 15.2,
};

// Emergency Alerts Mock Data
export const mockEmergencies = [
  {
    id: '1',
    title: 'Medical Emergency - Sector 12',
    description: 'Patient requires immediate medical attention. Cardiac arrest reported.',
    location: 'Sector 12, Block A, Noida',
    coordinates: { lat: 28.5355, lng: 77.3910 },
    priority: 'critical',
    status: 'active',
    reportedBy: {
      id: 'u1',
      name: 'Rahul Kumar',
      phone: '+91 9876543210',
      avatar: null,
    },
    assignedTo: {
      id: 'v1',
      name: 'Dr. Priya Sharma',
      role: 'Medical Volunteer',
    },
    createdAt: new Date('2026-02-05T10:30:00'),
    updatedAt: new Date('2026-02-05T10:32:00'),
    estimatedResponseTime: 15,
    type: 'medical',
  },
  {
    id: '2',
    title: 'Fire Incident - Commercial Complex',
    description: 'Fire reported in basement parking area. Multiple vehicles involved.',
    location: 'Sector 18, Noida',
    coordinates: { lat: 28.5680, lng: 77.3260 },
    priority: 'critical',
    status: 'in_progress',
    reportedBy: {
      id: 'u2',
      name: 'Anita Singh',
      phone: '+91 9876543211',
      avatar: null,
    },
    assignedTo: {
      id: 'v2',
      name: 'Fire Team Alpha',
      role: 'Fire Department',
    },
    createdAt: new Date('2026-02-05T09:15:00'),
    updatedAt: new Date('2026-02-05T10:45:00'),
    estimatedResponseTime: 25,
    type: 'fire',
  },
  {
    id: '3',
    title: 'Road Accident - Highway',
    description: 'Multi-vehicle collision on Noida-Greater Noida Expressway',
    location: 'KM 12, Noida-Greater Noida Expressway',
    coordinates: { lat: 28.4950, lng: 77.4120 },
    priority: 'high',
    status: 'active',
    reportedBy: {
      id: 'u3',
      name: 'Vikram Mehta',
      phone: '+91 9876543212',
      avatar: null,
    },
    assignedTo: null,
    createdAt: new Date('2026-02-05T11:20:00'),
    updatedAt: new Date('2026-02-05T11:20:00'),
    estimatedResponseTime: null,
    type: 'accident',
  },
  {
    id: '4',
    title: 'Missing Person - Child',
    description: '8-year-old child missing from park area since morning',
    location: 'Central Park, Sector 32, Noida',
    coordinates: { lat: 28.5850, lng: 77.3580 },
    priority: 'high',
    status: 'active',
    reportedBy: {
      id: 'u4',
      name: 'Sunita Devi',
      phone: '+91 9876543213',
      avatar: null,
    },
    assignedTo: {
      id: 'v3',
      name: 'Search Team B',
      role: 'Police Volunteers',
    },
    createdAt: new Date('2026-02-05T08:00:00'),
    updatedAt: new Date('2026-02-05T11:30:00'),
    estimatedResponseTime: null,
    type: 'missing_person',
  },
  {
    id: '5',
    title: 'Power Outage - Residential Area',
    description: 'Complete power failure affecting 500+ households',
    location: 'Sector 45, Noida',
    coordinates: { lat: 28.5520, lng: 77.3580 },
    priority: 'medium',
    status: 'pending',
    reportedBy: {
      id: 'u5',
      name: 'Amit Gupta',
      phone: '+91 9876543214',
      avatar: null,
    },
    assignedTo: null,
    createdAt: new Date('2026-02-05T11:45:00'),
    updatedAt: new Date('2026-02-05T11:45:00'),
    estimatedResponseTime: null,
    type: 'infrastructure',
  },
];

// Grievances Mock Data
export const mockGrievances = [
  {
    id: 'g1',
    title: 'Broken Street Lights on Main Road',
    description: 'Multiple street lights are not working on the main road for the past week, creating safety concerns.',
    category: 'Infrastructure',
    status: 'pending',
    priority: 'medium',
    location: 'Sector 62, Noida',
    reportedBy: {
      id: 'u10',
      name: 'Rajesh Verma',
      email: 'rajesh@example.com',
      phone: '+91 9876543220',
    },
    assignedTo: null,
    attachments: [],
    createdAt: new Date('2026-02-03T14:30:00'),
    updatedAt: new Date('2026-02-03T14:30:00'),
    expectedResolution: new Date('2026-02-10T00:00:00'),
  },
  {
    id: 'g2',
    title: 'Drainage System Blocked',
    description: 'The drainage system is completely blocked causing waterlogging during rain.',
    category: 'Infrastructure',
    status: 'in_progress',
    priority: 'high',
    location: 'Sector 78, Noida',
    reportedBy: {
      id: 'u11',
      name: 'Meera Sharma',
      email: 'meera@example.com',
      phone: '+91 9876543221',
    },
    assignedTo: {
      id: 't1',
      name: 'Maintenance Team A',
      department: 'Public Works',
    },
    attachments: ['drainage_photo1.jpg', 'drainage_photo2.jpg'],
    createdAt: new Date('2026-02-01T09:00:00'),
    updatedAt: new Date('2026-02-04T16:00:00'),
    expectedResolution: new Date('2026-02-08T00:00:00'),
  },
  {
    id: 'g3',
    title: 'Poor Public Transport Service',
    description: 'Buses are irregular and overcrowded during peak hours.',
    category: 'Transportation',
    status: 'pending',
    priority: 'medium',
    location: 'Sector 16, Noida',
    reportedBy: {
      id: 'u12',
      name: 'Arjun Patel',
      email: 'arjun@example.com',
      phone: '+91 9876543222',
    },
    assignedTo: null,
    attachments: [],
    createdAt: new Date('2026-02-04T11:20:00'),
    updatedAt: new Date('2026-02-04T11:20:00'),
    expectedResolution: new Date('2026-02-15T00:00:00'),
  },
];

// QR Alerts Mock Data
export const mockQrAlerts = [
  {
    id: 'qr1',
    qrCode: 'JAN-QR-001234',
    location: 'Bus Stop, Sector 18',
    scannedBy: {
      id: 'u20',
      name: 'Sanjay Kumar',
      phone: '+91 9876543230',
    },
    alertType: 'emergency',
    message: 'Medical help needed at bus stop',
    coordinates: { lat: 28.5700, lng: 77.3200 },
    status: 'active',
    createdAt: new Date('2026-02-05T10:15:00'),
    respondedAt: null,
  },
  {
    id: 'qr2',
    qrCode: 'JAN-QR-001235',
    location: 'Metro Station, Sector 16',
    scannedBy: {
      id: 'u21',
      name: 'Priya Reddy',
      phone: '+91 9876543231',
    },
    alertType: 'safety',
    message: 'Suspicious activity reported',
    coordinates: { lat: 28.5750, lng: 77.3300 },
    status: 'resolved',
    createdAt: new Date('2026-02-05T08:30:00'),
    respondedAt: new Date('2026-02-05T09:00:00'),
  },
];

// Partners Mock Data
export const mockPartners = [
  {
    id: 'p1',
    name: 'Max Healthcare',
    type: 'hospital',
    email: 'contact@maxhealthcare.com',
    phone: '+91 120 4567890',
    address: 'Sector 19, Noida',
    status: 'active',
    servicesOffered: ['Emergency Care', 'Ambulance', '24x7 Support'],
    contactPerson: 'Dr. Amit Sharma',
    rating: 4.8,
    totalCollaborations: 145,
    joinedDate: new Date('2025-06-15T00:00:00'),
  },
  {
    id: 'p2',
    name: 'RedCross India',
    type: 'ngo',
    email: 'info@redcross.org',
    phone: '+91 120 4567891',
    address: 'Sector 15, Noida',
    status: 'active',
    servicesOffered: ['Disaster Relief', 'Medical Aid', 'Volunteer Support'],
    contactPerson: 'Kavita Mishra',
    rating: 4.9,
    totalCollaborations: 234,
    joinedDate: new Date('2025-01-10T00:00:00'),
  },
  {
    id: 'p3',
    name: 'Noida Fire Department',
    type: 'government',
    email: 'fire@noida.gov.in',
    phone: '+91 120 4567892',
    address: 'Sector 20, Noida',
    status: 'active',
    servicesOffered: ['Fire Response', 'Rescue Operations', 'Safety Training'],
    contactPerson: 'Chief Ramesh Singh',
    rating: 4.7,
    totalCollaborations: 189,
    joinedDate: new Date('2024-11-01T00:00:00'),
  },
];

// Payments/Wallet Mock Data
export const mockPayments = [
  {
    id: 'pay1',
    transactionId: 'TXN202602050001',
    amount: 5000,
    currency: 'INR',
    type: 'donation',
    status: 'success',
    paymentMethod: 'upi',
    from: {
      id: 'u30',
      name: 'Rohit Sharma',
      email: 'rohit@example.com',
    },
    to: 'Emergency Relief Fund',
    purpose: 'Support for fire victims',
    createdAt: new Date('2026-02-05T09:30:00'),
    processedAt: new Date('2026-02-05T09:30:30'),
  },
  {
    id: 'pay2',
    transactionId: 'TXN202602050002',
    amount: 2000,
    currency: 'INR',
    type: 'donation',
    status: 'success',
    paymentMethod: 'card',
    from: {
      id: 'u31',
      name: 'Sneha Kapoor',
      email: 'sneha@example.com',
    },
    to: 'Medical Emergency Fund',
    purpose: 'Medical assistance',
    createdAt: new Date('2026-02-05T11:15:00'),
    processedAt: new Date('2026-02-05T11:15:15'),
  },
  {
    id: 'pay3',
    transactionId: 'TXN202602050003',
    amount: 10000,
    currency: 'INR',
    type: 'donation',
    status: 'pending',
    paymentMethod: 'netbanking',
    from: {
      id: 'u32',
      name: 'Anil Mehta',
      email: 'anil@example.com',
    },
    to: 'General Fund',
    purpose: 'Community support',
    createdAt: new Date('2026-02-05T11:45:00'),
    processedAt: null,
  },
];

// Banners Mock Data
export const mockBanners = [
  {
    id: 'b1',
    title: 'Emergency Preparedness Week',
    description: 'Join us for a week-long emergency preparedness campaign',
    imageUrl: '/assest/images/banner1.jpg',
    type: 'promotional',
    position: 'top',
    targetUrl: '/events/emergency-week',
    startDate: new Date('2026-02-10T00:00:00'),
    endDate: new Date('2026-02-17T23:59:59'),
    status: 'scheduled',
    impressions: 0,
    clicks: 0,
    createdAt: new Date('2026-02-01T00:00:00'),
  },
  {
    id: 'b2',
    title: 'Download JAN Mobile App',
    description: 'Get instant emergency alerts on your phone',
    imageUrl: '/assest/images/banner2.jpg',
    type: 'informational',
    position: 'middle',
    targetUrl: 'https://play.google.com/store',
    startDate: new Date('2026-02-01T00:00:00'),
    endDate: new Date('2026-03-01T23:59:59'),
    status: 'active',
    impressions: 12450,
    clicks: 892,
    createdAt: new Date('2026-01-28T00:00:00'),
  },
];

// Chart Data Mock
export const mockChartData = {
  emergencyTrends: [
    { month: 'Aug', count: 45 },
    { month: 'Sep', count: 52 },
    { month: 'Oct', count: 38 },
    { month: 'Nov', count: 65 },
    { month: 'Dec', count: 48 },
    { month: 'Jan', count: 71 },
    { month: 'Feb', count: 23 },
  ],
  userGrowth: [
    { month: 'Aug', users: 12000 },
    { month: 'Sep', users: 12800 },
    { month: 'Oct', users: 13200 },
    { month: 'Nov', users: 13900 },
    { month: 'Dec', users: 14500 },
    { month: 'Jan', users: 15000 },
    { month: 'Feb', users: 15234 },
  ],
  categoryDistribution: [
    { category: 'Medical', value: 35 },
    { category: 'Fire', value: 12 },
    { category: 'Accident', value: 28 },
    { category: 'Infrastructure', value: 15 },
    { category: 'Others', value: 10 },
  ],
};

// Mock data fetcher function
export function getMockData(endpoint: string) {
  // Route to appropriate mock data based on endpoint
  if (endpoint.includes('/dashboard') || endpoint.includes('/stats')) {
    return mockDashboardStats;
  }
  if (endpoint.includes('/emergencies')) {
    return mockEmergencies;
  }
  if (endpoint.includes('/grievances')) {
    return mockGrievances;
  }
  if (endpoint.includes('/qr-alerts')) {
    return mockQrAlerts;
  }
  if (endpoint.includes('/partners')) {
    return mockPartners;
  }
  if (endpoint.includes('/payments') || endpoint.includes('/wallet')) {
    return mockPayments;
  }
  if (endpoint.includes('/banners')) {
    return mockBanners;
  }
  if (endpoint.includes('/charts')) {
    return mockChartData;
  }

  // Default response
  return {
    success: true,
    message: 'Mock data retrieved successfully',
    data: null,
  };
}
