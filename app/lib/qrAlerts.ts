export type QRAlertType = 'key_chain' | 'mobile' | 'laptop' | 'dog' | 'wrong_parking' | 'highway_nhai';
export type QRAlertStatus = 'active' | 'resolved' | 'pending';

export interface QRAlert {
  id: string;
  qrCode: string;
  type: QRAlertType;
  scannerName: string;
  scannerPhone: string;
  scannerLocation: string;
  timeScanned: Date;
  status: QRAlertStatus;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  ownerAddress: string;
  itemDescription: string;
  resolutionNote?: string;
  returnedToOwner?: boolean;
  contactedScanner?: boolean;
  images?: string[];
  timeline: QRAlertTimelineEvent[];
}

export interface QRAlertTimelineEvent {
  id: string;
  timestamp: Date;
  action: string;
  actor: string;
  notes?: string;
}

// Mock QR alerts data
export const mockQRAlerts: QRAlert[] = [
  {
    id: 'QR-2026-001',
    qrCode: 'JAN-KEY-89234',
    type: 'key_chain',
    scannerName: 'Rajesh Kumar',
    scannerPhone: '+91 98765 43210',
    scannerLocation: 'Connaught Place, New Delhi',
    timeScanned: new Date(Date.now() - 30 * 60 * 1000), // 30 min ago
    status: 'active',
    ownerName: 'Amit Sharma',
    ownerPhone: '+91 99887 76543',
    ownerEmail: 'amit.sharma@email.com',
    ownerAddress: 'Flat 301, Green Park, New Delhi',
    itemDescription: 'Car keys with BMW keychain and 3 house keys',
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        action: 'QR Code Scanned',
        actor: 'Rajesh Kumar',
        notes: 'Found keys near Metro Station',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 25 * 60 * 1000),
        action: 'Owner Notified',
        actor: 'System',
        notes: 'SMS and Email sent to owner',
      },
    ],
  },
  {
    id: 'QR-2026-002',
    qrCode: 'JAN-MOB-45678',
    type: 'mobile',
    scannerName: 'Priya Verma',
    scannerPhone: '+91 87654 32109',
    scannerLocation: 'Cyber Hub, Gurugram',
    timeScanned: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    status: 'resolved',
    ownerName: 'Neha Singh',
    ownerPhone: '+91 98123 45678',
    ownerEmail: 'neha.singh@email.com',
    ownerAddress: 'Tower B, DLF Phase 3, Gurugram',
    itemDescription: 'iPhone 15 Pro with blue case',
    resolutionNote: 'Phone returned to owner at scanner location',
    returnedToOwner: true,
    contactedScanner: true,
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        action: 'QR Code Scanned',
        actor: 'Priya Verma',
        notes: 'Found phone on restaurant table',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 115 * 60 * 1000),
        action: 'Owner Contacted',
        actor: 'Priya Verma',
        notes: 'Called owner directly',
      },
      {
        id: 'T3',
        timestamp: new Date(Date.now() - 90 * 60 * 1000),
        action: 'Item Returned',
        actor: 'System',
        notes: 'Owner picked up phone from scanner',
      },
      {
        id: 'T4',
        timestamp: new Date(Date.now() - 90 * 60 * 1000),
        action: 'Alert Resolved',
        actor: 'Priya Verma',
        notes: 'Successfully returned to owner',
      },
    ],
  },
  {
    id: 'QR-2026-003',
    qrCode: 'JAN-LAP-78901',
    type: 'laptop',
    scannerName: 'Vikram Malhotra',
    scannerPhone: '+91 76543 21098',
    scannerLocation: 'Nehru Place Metro Station',
    timeScanned: new Date(Date.now() - 45 * 60 * 1000), // 45 min ago
    status: 'pending',
    ownerName: 'Rohit Gupta',
    ownerPhone: '+91 89234 56789',
    ownerEmail: 'rohit.gupta@email.com',
    ownerAddress: 'Sector 18, Noida',
    itemDescription: 'Dell XPS 15 laptop with JAN sticker',
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        action: 'QR Code Scanned',
        actor: 'Vikram Malhotra',
        notes: 'Found laptop bag on metro seat',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 40 * 60 * 1000),
        action: 'Owner Notified',
        actor: 'System',
        notes: 'Multiple notification attempts',
      },
    ],
  },
  {
    id: 'QR-2026-004',
    qrCode: 'JAN-DOG-23456',
    type: 'dog',
    scannerName: 'Sneha Patel',
    scannerPhone: '+91 98234 56781',
    scannerLocation: 'Lodhi Garden',
    timeScanned: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    status: 'resolved',
    ownerName: 'Arjun Mehta',
    ownerPhone: '+91 87123 45678',
    ownerEmail: 'arjun.mehta@email.com',
    ownerAddress: 'Defence Colony, New Delhi',
    itemDescription: 'Golden Retriever, male, name: Bruno',
    resolutionNote: 'Dog reunited with owner',
    returnedToOwner: true,
    contactedScanner: true,
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        action: 'QR Code Scanned',
        actor: 'Sneha Patel',
        notes: 'Found dog wandering in park',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 170 * 60 * 1000),
        action: 'Owner Contacted',
        actor: 'System',
        notes: 'Owner informed about dog location',
      },
      {
        id: 'T3',
        timestamp: new Date(Date.now() - 150 * 60 * 1000),
        action: 'Pet Returned',
        actor: 'Sneha Patel',
        notes: 'Owner came to park and picked up Bruno',
      },
      {
        id: 'T4',
        timestamp: new Date(Date.now() - 150 * 60 * 1000),
        action: 'Alert Resolved',
        actor: 'Sneha Patel',
        notes: 'Happy reunion completed',
      },
    ],
  },
  {
    id: 'QR-2026-005',
    qrCode: 'JAN-PARK-34567',
    type: 'wrong_parking',
    scannerName: 'Traffic Manager System',
    scannerPhone: '+91 11 2345 6789',
    scannerLocation: 'Saket District Centre Parking',
    timeScanned: new Date(Date.now() - 15 * 60 * 1000), // 15 min ago
    status: 'active',
    ownerName: 'Kavita Reddy',
    ownerPhone: '+91 98765 12345',
    ownerEmail: 'kavita.reddy@email.com',
    ownerAddress: 'Saket, New Delhi',
    itemDescription: 'White Honda City, DL-3C-AB-1234, parked in no-parking zone',
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        action: 'Wrong Parking Detected',
        actor: 'Traffic Manager',
        notes: 'Vehicle blocking entrance',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 12 * 60 * 1000),
        action: 'Owner Notified',
        actor: 'System',
        notes: 'SMS sent to move vehicle immediately',
      },
    ],
  },
  {
    id: 'QR-2026-006',
    qrCode: 'JAN-NHAI-56789',
    type: 'highway_nhai',
    scannerName: 'Highway Patrol Officer',
    scannerPhone: '+91 1800 267 624',
    scannerLocation: 'KM 45, Delhi-Jaipur Highway',
    timeScanned: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
    status: 'active',
    ownerName: 'Suresh Reddy',
    ownerPhone: '+91 99123 45678',
    ownerEmail: 'suresh.reddy@email.com',
    ownerAddress: 'Vasant Kunj, New Delhi',
    itemDescription: 'Vehicle breakdown - Toyota Fortuner, DL-8C-XY-5678',
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        action: 'Highway Emergency',
        actor: 'Highway Patrol',
        notes: 'Vehicle breakdown reported',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 55 * 60 * 1000),
        action: 'Tow Service Dispatched',
        actor: 'NHAI Control Room',
        notes: 'Estimated arrival: 20 minutes',
      },
    ],
  },
  {
    id: 'QR-2026-007',
    qrCode: 'JAN-KEY-12345',
    type: 'key_chain',
    scannerName: 'Manish Joshi',
    scannerPhone: '+91 87654 98765',
    scannerLocation: 'India Gate',
    timeScanned: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    status: 'resolved',
    ownerName: 'Deepak Singh',
    ownerPhone: '+91 98234 76543',
    ownerEmail: 'deepak.singh@email.com',
    ownerAddress: 'Mayur Vihar, New Delhi',
    itemDescription: 'Office keys with Infosys tag',
    resolutionNote: 'Keys couriered to owner address',
    returnedToOwner: true,
    contactedScanner: true,
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        action: 'QR Code Scanned',
        actor: 'Manish Joshi',
        notes: 'Found on jogging track',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 4.5 * 60 * 60 * 1000),
        action: 'Courier Arranged',
        actor: 'System',
        notes: 'Keys sent via courier',
      },
      {
        id: 'T3',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        action: 'Item Delivered',
        actor: 'Courier Service',
        notes: 'Received by owner',
      },
      {
        id: 'T4',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        action: 'Alert Resolved',
        actor: 'System',
        notes: 'Successfully delivered to owner',
      },
    ],
  },
  {
    id: 'QR-2026-008',
    qrCode: 'JAN-MOB-98765',
    type: 'mobile',
    scannerName: 'Auto Driver #4523',
    scannerPhone: '+91 76543 87654',
    scannerLocation: 'Karol Bagh',
    timeScanned: new Date(Date.now() - 20 * 60 * 1000), // 20 min ago
    status: 'pending',
    ownerName: 'Simran Kaur',
    ownerPhone: '+91 89876 54321',
    ownerEmail: 'simran.kaur@email.com',
    ownerAddress: 'Model Town, New Delhi',
    itemDescription: 'Samsung Galaxy S24 with purple case',
    timeline: [
      {
        id: 'T1',
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
        action: 'QR Code Scanned',
        actor: 'Auto Driver',
        notes: 'Phone left in auto rickshaw',
      },
      {
        id: 'T2',
        timestamp: new Date(Date.now() - 18 * 60 * 1000),
        action: 'Owner Notified',
        actor: 'System',
        notes: 'Waiting for owner response',
      },
    ],
  },
];

// Get QR alert type label
export const getQRAlertTypeLabel = (type: QRAlertType): string => {
  const labels: Record<QRAlertType, string> = {
    key_chain: 'Key Chain',
    mobile: 'Mobile Phone',
    laptop: 'Laptop',
    dog: 'Pet/Dog',
    wrong_parking: 'Wrong Parking',
    highway_nhai: 'Highway/NHAI',
  };
  return labels[type];
};

// Get statistics
export const getQRAlertStats = (alerts: QRAlert[]) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const scansToday = alerts.filter((alert) => {
    const scanDate = new Date(alert.timeScanned);
    scanDate.setHours(0, 0, 0, 0);
    return scanDate.getTime() === today.getTime();
  }).length;

  const activeAlerts = alerts.filter((a) => a.status === 'active').length;
  const resolvedAlerts = alerts.filter((a) => a.status === 'resolved').length;

  // Find most common type
  const typeCounts: Record<string, number> = {};
  alerts.forEach((alert) => {
    typeCounts[alert.type] = (typeCounts[alert.type] || 0) + 1;
  });
  const mostCommonType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0];

  return {
    scansToday,
    activeAlerts,
    resolvedAlerts,
    mostCommonType: mostCommonType ? getQRAlertTypeLabel(mostCommonType[0] as QRAlertType) : 'N/A',
  };
};

// Get type breakdown
export const getTypeBreakdown = (alerts: QRAlert[]) => {
  const breakdown: Record<QRAlertType, number> = {
    key_chain: 0,
    mobile: 0,
    laptop: 0,
    dog: 0,
    wrong_parking: 0,
    highway_nhai: 0,
  };

  alerts.forEach((alert) => {
    breakdown[alert.type]++;
  });

  return Object.entries(breakdown).map(([type, count]) => ({
    type: type as QRAlertType,
    label: getQRAlertTypeLabel(type as QRAlertType),
    count,
  }));
};
