export interface User {
  id: string;
  email: string;
  name: string;
  role: 'producer' | 'certifier' | 'buyer' | 'auditor' | 'admin';
  organization?: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin?: string;
}

export interface Credit {
  id: string;
  title: string;
  description: string;
  amount: number;
  pricePerCredit: number;
  totalValue: number;
  producer: string;
  producerOrg: string;
  certifier: string;
  location: string;
  productionDate: string;
  certificationDate: string;
  expiryDate: string;
  status: 'available' | 'sold' | 'retired' | 'pending';
  sustainability: {
    carbonOffset: number;
    renewableEnergy: number;
    waterUsage: number;
  };
  documents: string[];
}

export interface Transaction {
  id: string;
  type: 'mint' | 'transfer' | 'retire' | 'purchase';
  creditId: string;
  creditTitle: string;
  from: string;
  to: string;
  amount: number;
  pricePerCredit: number;
  totalValue: number;
  timestamp: string;
  blockHash: string;
  gasUsed: number;
  status: 'completed' | 'pending' | 'failed';
}

export interface DashboardStats {
  totalCredits: number;
  totalValue: number;
  totalTransactions: number;
  activeUsers: number;
  creditsThisMonth: number;
  valueThisMonth: number;
  transactionsThisMonth: number;
  topProducers: Array<{
    name: string;
    organization: string;
    credits: number;
    value: number;
  }>;
}

export interface MarketplaceFilters {
  priceRange: [number, number];
  location: string[];
  producer: string[];
  sustainabilityRating: number;
  productionDateRange: [string, string];
}