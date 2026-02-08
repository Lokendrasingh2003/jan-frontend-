export type PartnerType = 'state' | 'district';
export type PartnerStatus = 'active' | 'inactive' | 'pending';

export interface Partner {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: PartnerType;
  state: string;
  district?: string;
  companyName: string;
  gstNumber: string;
  registrationNumber: string;
  commissionRate: number;
  totalRevenue: number;
  totalEarned: number;
  pendingPayment: number;
  usersReferred: number;
  activeUsers: number;
  status: PartnerStatus;
  joinDate: Date;
  address: string;
  documents: {
    idProof?: string;
    addressProof?: string;
    agreement?: string;
  };
  activityLog: PartnerActivity[];
}

export interface PartnerActivity {
  id: string;
  timestamp: Date;
  action: string;
  description: string;
  performer: string;
}

// Indian States
export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
];

// Sample districts by state (limited for demo)
export const DISTRICTS_BY_STATE: Record<string, string[]> = {
  'Delhi': ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'South Delhi', 'West Delhi'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad'],
  'Karnataka': ['Bangalore Urban', 'Bangalore Rural', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Allahabad'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
};

// Mock partners data
export const mockPartners: Partner[] = [
  {
    id: 'SP-001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '+91 98765 43210',
    type: 'state',
    state: 'Delhi',
    companyName: 'Delhi Healthcare Solutions Pvt Ltd',
    gstNumber: '07AAACD1234E1Z5',
    registrationNumber: 'DL-HC-2024-001',
    commissionRate: 3,
    totalRevenue: 2500000,
    totalEarned: 75000,
    pendingPayment: 15000,
    usersReferred: 1250,
    activeUsers: 980,
    status: 'active',
    joinDate: new Date('2024-06-15'),
    address: 'Plot 45, Connaught Place, New Delhi - 110001',
    documents: {
      idProof: 'aadhar_rajesh.pdf',
      addressProof: 'utility_bill.pdf',
      agreement: 'partnership_agreement.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        action: 'Payment Processed',
        description: 'Commission payment of ₹15,000 processed',
        performer: 'System',
      },
      {
        id: 'A2',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        action: 'New User Referral',
        description: '5 new users joined via referral code',
        performer: 'Rajesh Kumar',
      },
    ],
  },
  {
    id: 'DP-001',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 87654 32109',
    type: 'district',
    state: 'Delhi',
    district: 'South Delhi',
    companyName: 'South Delhi Medical Services',
    gstNumber: '07BBBCD5678F2Z6',
    registrationNumber: 'SD-MS-2024-045',
    commissionRate: 5,
    totalRevenue: 850000,
    totalEarned: 42500,
    pendingPayment: 8500,
    usersReferred: 420,
    activeUsers: 315,
    status: 'active',
    joinDate: new Date('2024-08-20'),
    address: 'B-12, Hauz Khas, South Delhi - 110016',
    documents: {
      idProof: 'pan_priya.pdf',
      addressProof: 'rent_agreement.pdf',
      agreement: 'district_partnership.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        action: 'Profile Updated',
        description: 'Updated contact information',
        performer: 'Priya Sharma',
      },
    ],
  },
  {
    id: 'SP-002',
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    phone: '+91 99887 76655',
    type: 'state',
    state: 'Gujarat',
    companyName: 'Gujarat Health Partners Ltd',
    gstNumber: '24CCCCD9012G3Z7',
    registrationNumber: 'GJ-HP-2024-012',
    commissionRate: 3,
    totalRevenue: 3200000,
    totalEarned: 96000,
    pendingPayment: 22000,
    usersReferred: 1580,
    activeUsers: 1245,
    status: 'active',
    joinDate: new Date('2024-05-10'),
    address: 'Commercial Complex, Ashram Road, Ahmedabad - 380009',
    documents: {
      idProof: 'aadhar_amit.pdf',
      addressProof: 'property_papers.pdf',
      agreement: 'partnership_agreement.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        action: 'Milestone Achieved',
        description: 'Reached 1500 user referrals',
        performer: 'System',
      },
    ],
  },
  {
    id: 'DP-002',
    name: 'Sneha Verma',
    email: 'sneha.verma@example.com',
    phone: '+91 98123 45678',
    type: 'district',
    state: 'Maharashtra',
    district: 'Pune',
    companyName: 'Pune District Healthcare',
    gstNumber: '27DDDCD3456H4Z8',
    registrationNumber: 'PN-DH-2024-089',
    commissionRate: 5,
    totalRevenue: 1200000,
    totalEarned: 60000,
    pendingPayment: 12000,
    usersReferred: 595,
    activeUsers: 478,
    status: 'active',
    joinDate: new Date('2024-07-05'),
    address: 'Office 302, Koregaon Park, Pune - 411001',
    documents: {
      idProof: 'driving_license.pdf',
      addressProof: 'electricity_bill.pdf',
      agreement: 'district_partnership.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
        action: 'New Campaign Launched',
        description: 'Started awareness campaign in local area',
        performer: 'Sneha Verma',
      },
    ],
  },
  {
    id: 'DP-003',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    phone: '+91 87123 98765',
    type: 'district',
    state: 'Rajasthan',
    district: 'Jaipur',
    companyName: 'Jaipur Medical Associates',
    gstNumber: '08EEECD7890I5Z9',
    registrationNumber: 'JP-MA-2024-156',
    commissionRate: 5,
    totalRevenue: 680000,
    totalEarned: 34000,
    pendingPayment: 6800,
    usersReferred: 340,
    activeUsers: 265,
    status: 'pending',
    joinDate: new Date('2026-02-01'),
    address: 'Malviya Nagar, Jaipur - 302017',
    documents: {
      idProof: 'aadhar_vikram.pdf',
      addressProof: 'bank_statement.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
        action: 'Application Submitted',
        description: 'Partnership application submitted for review',
        performer: 'Vikram Singh',
      },
    ],
  },
  {
    id: 'SP-003',
    name: 'Kavita Reddy',
    email: 'kavita.reddy@example.com',
    phone: '+91 98234 56789',
    type: 'state',
    state: 'Karnataka',
    companyName: 'Karnataka Health Network',
    gstNumber: '29FFFCD4567J6Z0',
    registrationNumber: 'KA-HN-2024-034',
    commissionRate: 3,
    totalRevenue: 1950000,
    totalEarned: 58500,
    pendingPayment: 11700,
    usersReferred: 975,
    activeUsers: 812,
    status: 'active',
    joinDate: new Date('2024-09-12'),
    address: 'MG Road, Bangalore - 560001',
    documents: {
      idProof: 'passport_kavita.pdf',
      addressProof: 'property_tax.pdf',
      agreement: 'partnership_agreement.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        action: 'Training Completed',
        description: 'Completed partner training program',
        performer: 'Kavita Reddy',
      },
    ],
  },
  {
    id: 'DP-004',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@example.com',
    phone: '+91 76543 21098',
    type: 'district',
    state: 'Delhi',
    district: 'East Delhi',
    companyName: 'East Delhi Health Services',
    gstNumber: '07GGGCD2345K7Z1',
    registrationNumber: 'ED-HS-2024-178',
    commissionRate: 5,
    totalRevenue: 520000,
    totalEarned: 26000,
    pendingPayment: 5200,
    usersReferred: 260,
    activeUsers: 198,
    status: 'inactive',
    joinDate: new Date('2024-10-25'),
    address: 'Preet Vihar, East Delhi - 110092',
    documents: {
      idProof: 'voter_id.pdf',
      addressProof: 'rent_agreement.pdf',
      agreement: 'district_partnership.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        action: 'Account Suspended',
        description: 'Account temporarily deactivated due to inactivity',
        performer: 'Admin',
      },
    ],
  },
  {
    id: 'SP-004',
    name: 'Deepak Joshi',
    email: 'deepak.joshi@example.com',
    phone: '+91 89234 67890',
    type: 'state',
    state: 'Uttar Pradesh',
    companyName: 'UP Healthcare Alliance',
    gstNumber: '09HHHCD6789L8Z2',
    registrationNumber: 'UP-HA-2025-001',
    commissionRate: 3,
    totalRevenue: 0,
    totalEarned: 0,
    pendingPayment: 0,
    usersReferred: 0,
    activeUsers: 0,
    status: 'pending',
    joinDate: new Date('2026-02-03'),
    address: 'Hazratganj, Lucknow - 226001',
    documents: {
      idProof: 'aadhar_deepak.pdf',
    },
    activityLog: [
      {
        id: 'A1',
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
        action: 'Application Submitted',
        description: 'New state partnership application submitted',
        performer: 'Deepak Joshi',
      },
    ],
  },
];

// Utility functions
export const getPartnerTypeLabel = (type: PartnerType): string => {
  return type === 'state' ? 'State Partner' : 'District Partner';
};

export const getStatusColor = (status: PartnerStatus): 'success' | 'error' | 'warning' => {
  switch (status) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'error';
    case 'pending':
      return 'warning';
  }
};

export const getPartnerStats = (partners: Partner[]) => {
  const totalPartners = partners.length;
  const pendingApprovals = partners.filter((p) => p.status === 'pending').length;
  const activeStatePartners = partners.filter((p) => p.type === 'state' && p.status === 'active').length;
  const activeDistrictPartners = partners.filter((p) => p.type === 'district' && p.status === 'active').length;

  return {
    totalPartners,
    pendingApprovals,
    activeStatePartners,
    activeDistrictPartners,
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
