    import { User, Credit, Transaction, DashboardStats } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'producer@greenh2.com',
    name: 'Sarah Chen',
    role: 'producer',
    organization: 'Green Energy Solutions',
    status: 'active',
    createdAt: '2024-01-15T08:00:00Z',
    lastLogin: '2024-08-29T10:30:00Z'
  },
  {
    id: '2',
    email: 'certifier@veridian.com',
    name: 'Dr. Michael Torres',
    role: 'certifier',
    organization: 'Veridian Certification',
    status: 'active',
    createdAt: '2024-02-01T09:00:00Z',
    lastLogin: '2024-08-29T14:15:00Z'
  },
  {
    id: '3',
    email: 'buyer@cleantech.com',
    name: 'Emily Rodriguez',
    role: 'buyer',
    organization: 'CleanTech Industries',
    status: 'active',
    createdAt: '2024-02-15T11:00:00Z',
    lastLogin: '2024-08-29T16:45:00Z'
  },
  {
    id: '4',
    email: 'auditor@blockchain.audit',
    name: 'James Wilson',
    role: 'auditor',
    organization: 'Blockchain Audit Services',
    status: 'active',
    createdAt: '2024-03-01T13:00:00Z',
    lastLogin: '2024-08-29T12:20:00Z'
  },
  {
    id: '5',
    email: 'admin@greenh2ledger.com',
    name: 'Alexandra Kim',
    role: 'admin',
    organization: 'GreenH2 Ledger',
    status: 'active',
    createdAt: '2024-01-01T00:00:00Z',
    lastLogin: '2024-08-30T08:00:00Z'
  }
];

export const mockCredits: Credit[] = [
  {
    id: 'CR001',
    title: 'Solar-Powered Green H2 - Q2 2024',
    description: 'High-purity green hydrogen produced using 100% solar energy at our Nevada facility.',
    amount: 1000,
    pricePerCredit: 45.50,
    totalValue: 45500,
    producer: 'Sarah Chen',
    producerOrg: 'Green Energy Solutions',
    certifier: 'Dr. Michael Torres',
    location: 'Nevada, USA',
    productionDate: '2024-06-15T00:00:00Z',
    certificationDate: '2024-06-20T00:00:00Z',
    expiryDate: '2026-06-20T00:00:00Z',
    status: 'available',
    sustainability: {
      carbonOffset: 850,
      renewableEnergy: 100,
      waterUsage: 12.5
    },
    documents: ['production-cert.pdf', 'sustainability-report.pdf']
  },
  {
    id: 'CR002',
    title: 'Wind-Powered Green H2 - Q3 2024',
    description: 'Green hydrogen produced using offshore wind energy with advanced electrolysis technology.',
    amount: 750,
    pricePerCredit: 48.25,
    totalValue: 36187.50,
    producer: 'Sarah Chen',
    producerOrg: 'Green Energy Solutions',
    certifier: 'Dr. Michael Torres',
    location: 'California, USA',
    productionDate: '2024-07-20T00:00:00Z',
    certificationDate: '2024-07-25T00:00:00Z',
    expiryDate: '2026-07-25T00:00:00Z',
    status: 'available',
    sustainability: {
      carbonOffset: 920,
      renewableEnergy: 100,
      waterUsage: 10.2
    },
    documents: ['production-cert.pdf', 'wind-energy-cert.pdf']
  },
  {
    id: 'CR003',
    title: 'Hydro-Electric Green H2 - Q1 2024',
    description: 'Premium green hydrogen from hydroelectric power with zero carbon emissions.',
    amount: 1250,
    pricePerCredit: 42.75,
    totalValue: 53437.50,
    producer: 'Sarah Chen',
    producerOrg: 'Green Energy Solutions',
    certifier: 'Dr. Michael Torres',
    location: 'Oregon, USA',
    productionDate: '2024-03-10T00:00:00Z',
    certificationDate: '2024-03-15T00:00:00Z',
    expiryDate: '2026-03-15T00:00:00Z',
    status: 'sold',
    sustainability: {
      carbonOffset: 1050,
      renewableEnergy: 100,
      waterUsage: 8.7
    },
    documents: ['production-cert.pdf', 'hydro-certification.pdf']
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 'TX001',
    type: 'purchase',
    creditId: 'CR003',
    creditTitle: 'Hydro-Electric Green H2 - Q1 2024',
    from: 'Sarah Chen',
    to: 'Emily Rodriguez',
    amount: 500,
    pricePerCredit: 42.75,
    totalValue: 21375,
    timestamp: '2024-08-28T15:30:00Z',
    blockHash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    gasUsed: 150000,
    status: 'completed'
  },
  {
    id: 'TX002',
    type: 'mint',
    creditId: 'CR002',
    creditTitle: 'Wind-Powered Green H2 - Q3 2024',
    from: 'GreenH2 Ledger',
    to: 'Sarah Chen',
    amount: 750,
    pricePerCredit: 48.25,
    totalValue: 36187.50,
    timestamp: '2024-08-25T09:15:00Z',
    blockHash: '0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c',
    gasUsed: 200000,
    status: 'completed'
  },
  {
    id: 'TX003',
    type: 'transfer',
    creditId: 'CR001',
    creditTitle: 'Solar-Powered Green H2 - Q2 2024',
    from: 'Emily Rodriguez',
    to: 'CleanTech Industries',
    amount: 250,
    pricePerCredit: 45.50,
    totalValue: 11375,
    timestamp: '2024-08-29T11:45:00Z',
    blockHash: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
    gasUsed: 120000,
    status: 'pending'
  },
  {
    id: 'TX004',
    type: 'retire',
    creditId: 'CR003',
    creditTitle: 'Hydro-Electric Green H2 - Q1 2024',
    from: 'Emily Rodriguez',
    to: 'Retired',
    amount: 100,
    pricePerCredit: 42.75,
    totalValue: 4275,
    timestamp: '2024-08-29T14:20:00Z',
    blockHash: '0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e',
    gasUsed: 100000,
    status: 'completed'
  }
];

export const mockDashboardStats: DashboardStats = {
  totalCredits: 3000,
  totalValue: 135125,
  totalTransactions: 156,
  activeUsers: 234,
  creditsThisMonth: 450,
  valueThisMonth: 21500,
  transactionsThisMonth: 23,
  topProducers: [
    {
      name: 'Sarah Chen',
      organization: 'Green Energy Solutions',
      credits: 1200,
      value: 54800
    },
    {
      name: 'Nordic H2 Systems',
      organization: 'Nordic Green Energy',
      credits: 850,
      value: 38250
    },
    {
      name: 'Australian Solar H2',
      organization: 'AusSolar Industries',
      credits: 650,
      value: 29250
    }
  ]
};