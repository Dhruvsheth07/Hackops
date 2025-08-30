const { sequelize } = require('../config/database');
const { User, Credit, Transaction } = require('../models');

async function setupDatabase() {
  try {
    console.log('🔄 Setting up database...');
    
    // Sync all models (create tables)
    await sequelize.sync({ force: true });
    console.log('✅ Database tables created');
    
    // Create sample users
    const users = await User.bulkCreate([
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@greenh2.com',
        password: 'admin123',
        role: 'Admin',
        organization: 'GreenH2 System',
        walletAddress: '0x1234567890123456789012345678901234567890'
      },
      {
        firstName: 'John',
        lastName: 'Producer',
        email: 'producer@greenh2.com',
        password: 'producer123',
        role: 'Producer',
        organization: 'Solar Hydrogen Corp',
        walletAddress: '0x2345678901234567890123456789012345678901'
      },
      {
        firstName: 'Sarah',
        lastName: 'Certifier',
        email: 'certifier@greenh2.com',
        password: 'certifier123',
        role: 'Certifier',
        organization: 'Green Standards Institute',
        walletAddress: '0x3456789012345678901234567890123456789012'
      },
      {
        firstName: 'Mike',
        lastName: 'Buyer',
        email: 'buyer@greenh2.com',
        password: 'buyer123',
        role: 'Buyer',
        organization: 'Clean Energy Solutions',
        walletAddress: '0x4567890123456789012345678901234567890123'
      },
      {
        firstName: 'Lisa',
        lastName: 'Auditor',
        email: 'auditor@greenh2.com',
        password: 'auditor123',
        role: 'Auditor',
        organization: 'Environmental Compliance',
        walletAddress: '0x5678901234567890123456789012345678901234'
      }
    ]);
    console.log('✅ Sample users created');
    
    // Create sample credits
    const credits = await Credit.bulkCreate([
      {
        producerId: users[1].id, // John Producer
        amount: 100.50,
        location: 'Solar Farm Alpha, California',
        productionDate: new Date('2024-01-15'),
        description: 'Solar-powered electrolysis production',
        technology: 'Solar Electrolysis',
        energySource: 'Solar',
        status: 'pending',
        price: 0,
        currentOwnerId: users[1].id,
        originalOwnerId: users[1].id
      },
      {
        producerId: users[1].id, // John Producer
        amount: 75.25,
        location: 'Wind Farm Beta, Texas',
        productionDate: new Date('2024-01-20'),
        description: 'Wind-powered hydrogen production',
        technology: 'Wind Electrolysis',
        energySource: 'Wind',
        status: 'pending',
        price: 0,
        currentOwnerId: users[1].id,
        originalOwnerId: users[1].id
      }
    ]);
    console.log('✅ Sample credits created');
    
    // Create sample transactions
    await Transaction.bulkCreate([
      {
        type: 'production',
        creditId: credits[0].id,
        fromUserId: users[1].id,
        toUserId: users[1].id,
        amount: 100.50,
        price: 0,
        status: 'completed',
        metadata: {
          productionMethod: 'Solar Electrolysis',
          location: 'Solar Farm Alpha, California'
        }
      },
      {
        type: 'production',
        creditId: credits[1].id,
        fromUserId: users[1].id,
        toUserId: users[1].id,
        amount: 75.25,
        price: 0,
        status: 'completed',
        metadata: {
          productionMethod: 'Wind Electrolysis',
          location: 'Wind Farm Beta, Texas'
        }
      }
    ]);
    console.log('✅ Sample transactions created');
    
    console.log('\n🎉 Database setup completed successfully!');
    console.log('\n📋 Sample Data:');
    console.log(`👥 Users: ${users.length}`);
    console.log(`💎 Credits: ${credits.length}`);
    console.log(`📊 Transactions: ${credits.length}`);
    
    console.log('\n🔑 Sample Login Credentials:');
    console.log('Admin: admin@greenh2.com / admin123');
    console.log('Producer: producer@greenh2.com / producer123');
    console.log('Certifier: certifier@greenh2.com / certifier123');
    console.log('Buyer: buyer@greenh2.com / buyer123');
    console.log('Auditor: auditor@greenh2.com / auditor123');
    
    console.log('\n🚀 You can now start the server with: npm run dev');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = { setupDatabase };
