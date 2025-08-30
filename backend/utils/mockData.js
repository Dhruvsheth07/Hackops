const User = require('../models/User');
const Credit = require('../models/Credit');
const Transaction = require('../models/Transaction');
const bcrypt = require('bcryptjs');

/**
 * Setup mock data for development
 */
const setupMockData = async () => {
  try {
    console.log('🔄 Setting up mock data...');

    // Check if data already exists
    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('✅ Mock data already exists, skipping setup');
      return;
    }

    // Create mock users
    const mockUsers = await createMockUsers();
    console.log(`✅ Created ${mockUsers.length} mock users`);

    // Create mock credits
    const mockCredits = await createMockCredits(mockUsers);
    console.log(`✅ Created ${mockCredits.length} mock credits`);

    // Create mock transactions
    const mockTransactions = await createMockTransactions(mockUsers, mockCredits);
    console.log(`✅ Created ${mockTransactions.length} mock transactions`);

    console.log('🎉 Mock data setup completed successfully');

  } catch (error) {
    console.error('❌ Error setting up mock data:', error);
  }
};

/**
 * Create mock users
 */
const createMockUsers = async () => {
  const users = [
    {
      email: 'admin@greenh2ledger.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'Admin',
      organization: 'GreenH2 Ledger',
      walletAddress: '0x1234567890123456789012345678901234567890',
      isActive: true,
      isVerified: true
    },
    {
      email: 'producer1@example.com',
      password: 'password123',
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: 'Producer',
      organization: 'Green Hydrogen Solutions',
      walletAddress: '0x1111111111111111111111111111111111111111',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0123',
        address: '123 Green Street, Solar City, SC 12345',
        country: 'USA',
        website: 'https://greenhydrogensolutions.com',
        description: 'Leading producer of green hydrogen using renewable energy sources'
      }
    },
    {
      email: 'producer2@example.com',
      password: 'password123',
      firstName: 'Michael',
      lastName: 'Chen',
      role: 'Producer',
      organization: 'EcoHydrogen Corp',
      walletAddress: '0x2222222222222222222222222222222222222222',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0456',
        address: '456 Renewable Ave, Wind Town, WT 67890',
        country: 'USA',
        website: 'https://ecohydrogencorp.com',
        description: 'Sustainable hydrogen production from wind energy'
      }
    },
    {
      email: 'certifier1@example.com',
      password: 'password123',
      firstName: 'Dr. Emily',
      lastName: 'Rodriguez',
      role: 'Certifier',
      organization: 'Green Standards Institute',
      walletAddress: '0x3333333333333333333333333333333333333333',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0789',
        address: '789 Certification Blvd, Trust City, TC 11111',
        country: 'USA',
        website: 'https://greenstandards.org',
        description: 'Independent certification body for green hydrogen standards'
      }
    },
    {
      email: 'certifier2@example.com',
      password: 'password123',
      firstName: 'Dr. James',
      lastName: 'Wilson',
      role: 'Certifier',
      organization: 'Sustainable Energy Certifiers',
      walletAddress: '0x4444444444444444444444444444444444444444',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0124',
        address: '321 Verification Lane, Quality Town, QT 22222',
        country: 'USA',
        website: 'https://sustainablecertifiers.org',
        description: 'Certification services for sustainable energy projects'
      }
    },
    {
      email: 'buyer1@example.com',
      password: 'password123',
      firstName: 'Lisa',
      lastName: 'Thompson',
      role: 'Buyer',
      organization: 'Clean Energy Industries',
      walletAddress: '0x5555555555555555555555555555555555555555',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0457',
        address: '654 Industry Drive, Business City, BC 33333',
        country: 'USA',
        website: 'https://cleanenergyindustries.com',
        description: 'Industrial buyer of green hydrogen credits'
      }
    },
    {
      email: 'buyer2@example.com',
      password: 'password123',
      firstName: 'David',
      lastName: 'Brown',
      role: 'Buyer',
      organization: 'Transport Solutions Ltd',
      walletAddress: '0x6666666666666666666666666666666666666666',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0780',
        address: '987 Transport Way, Mobility City, MC 44444',
        country: 'USA',
        website: 'https://transportsolutions.com',
        description: 'Transportation company seeking green hydrogen credits'
      }
    },
    {
      email: 'auditor1@example.com',
      password: 'password123',
      firstName: 'Robert',
      lastName: 'Davis',
      role: 'Auditor',
      organization: 'Green Audit Services',
      walletAddress: '0x7777777777777777777777777777777777777777',
      isActive: true,
      isVerified: true,
      profile: {
        phone: '+1-555-0125',
        address: '147 Audit Street, Compliance City, CC 55555',
        country: 'USA',
        website: 'https://greenauditservices.com',
        description: 'Independent auditing services for green hydrogen projects'
      }
    }
  ];

  const createdUsers = [];
  for (const userData of users) {
    const user = new User(userData);
    await user.save();
    createdUsers.push(user);
  }

  return createdUsers;
};

/**
 * Create mock credits
 */
const createMockCredits = async (users) => {
  const producers = users.filter(u => u.role === 'Producer');
  const certifiers = users.filter(u => u.role === 'Certifier');
  const buyers = users.filter(u => u.role === 'Buyer');

  const credits = [];
  const productionMethods = ['electrolysis', 'steam_methane_reforming', 'biomass_gasification'];
  const energySources = ['renewable', 'nuclear', 'mixed'];
  const locations = [
    { country: 'USA', region: 'California', coordinates: { latitude: 36.7783, longitude: -119.4179 } },
    { country: 'USA', region: 'Texas', coordinates: { latitude: 31.9686, longitude: -99.9018 } },
    { country: 'USA', region: 'New York', coordinates: { latitude: 42.1657, longitude: -74.9481 } }
  ];

  for (let i = 0; i < 20; i++) {
    const producer = producers[Math.floor(Math.random() * producers.length)];
    const certifier = certifiers[Math.floor(Math.random() * certifiers.length)];
    const currentOwner = Math.random() > 0.3 ? producer : buyers[Math.floor(Math.random() * buyers.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    const productionMethod = productionMethods[Math.floor(Math.random() * productionMethods.length)];
    const energySource = energySources[Math.floor(Math.random() * energySources.length)];
    const amount = Math.floor(Math.random() * 1000) + 100; // 100-1100 kg
    const price = Math.floor(Math.random() * 50) + 10; // $10-60 per kg
    const carbonIntensity = Math.floor(Math.random() * 20) + 5; // 5-25 gCO2e/kg

    const productionDate = new Date();
    productionDate.setDate(productionDate.getDate() - Math.floor(Math.random() * 30)); // 0-30 days ago

    const certificationDate = new Date(productionDate);
    certificationDate.setDate(certificationDate.getDate() + Math.floor(Math.random() * 7)); // 0-7 days after production

    const expiryDate = new Date(certificationDate);
    expiryDate.setDate(expiryDate.getDate() + 365); // 1 year validity

    const status = currentOwner === producer ? 'certified' : 'sold';

    const credit = new Credit({
      producer: producer._id,
      certifier: certifier._id,
      amount,
      unit: 'kg',
      productionDate,
      certificationDate,
      expiryDate,
      status,
      price,
      currency: 'USD',
      currentOwner: currentOwner._id,
      originalOwner: producer._id,
      blockchainTxHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      tokenId: i + 1,
      metadata: {
        productionMethod,
        energySource,
        carbonIntensity,
        location,
        facility: {
          name: `${producer.organization} Facility ${i + 1}`,
          capacity: amount * 10,
          technology: productionMethod
        },
        certification: {
          standard: 'ISO 14064-2',
          body: certifier.organization,
          certificateNumber: `CERT-${Date.now()}-${i + 1}`
        }
      },
      verification: {
        isVerified: true,
        verifiedBy: certifier._id,
        verifiedAt: certificationDate,
        verificationNotes: 'Credit verified and certified according to standards'
      }
    });

    await credit.save();
    credits.push(credit);
  }

  return credits;
};

/**
 * Create mock transactions
 */
const createMockTransactions = async (users, credits) => {
  const transactions = [];
  const transactionTypes = ['mint', 'transfer', 'retire'];

  for (let i = 0; i < 30; i++) {
    const credit = credits[Math.floor(Math.random() * credits.length)];
    const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
    
    let from, to;
    
    switch (type) {
      case 'mint':
        from = null;
        to = credit.producer;
        break;
      case 'transfer':
        from = credit.originalOwner;
        to = credit.currentOwner;
        break;
      case 'retire':
        from = credit.currentOwner;
        to = null;
        break;
    }

    const transaction = new Transaction({
      type,
      credit: credit._id,
      from: from,
      to: to,
      amount: credit.amount,
      price: credit.price,
      currency: credit.currency,
      status: 'completed',
      blockchainTxHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      gasUsed: Math.floor(Math.random() * 100000) + 50000,
      gasPrice: Math.floor(Math.random() * 50) + 20,
      blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
      metadata: {
        notes: `${type} transaction for credit ${credit.creditId}`,
        reason: type === 'retire' ? 'Environmental offset' : undefined,
        productionDetails: credit.metadata
      }
    });

    await transaction.save();
    transactions.push(transaction);
  }

  return transactions;
};

module.exports = { setupMockData };
