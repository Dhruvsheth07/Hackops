# GreenH2 Ledger Backend

A comprehensive blockchain-based hydrogen credit tracking system built with Node.js, Express, MongoDB, and Solidity smart contracts.

## 🚀 Features

### Authentication & User Management
- **Role-based user registration**: Producer, Certifier, Buyer, Auditor, Admin
- **JWT-based authentication** with secure password hashing
- **Account lockout protection** after failed login attempts
- **User profile management** and verification system

### Smart Contract Integration
- **ERC721-based hydrogen credit tokens**
- **Role-based access control** on blockchain
- **Credit minting** (Certifiers only)
- **Credit transfer** (Producer → Buyer)
- **Credit retirement** (burn to prevent double counting)
- **Metadata storage** with production details

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

#### Producer APIs
- `POST /api/producer/submit` - Submit hydrogen production data

#### Certifier APIs
- `POST /api/certifier/approve` - Approve production & issue credits

#### Buyer APIs
- `GET /api/marketplace/list` - List available credits
- `POST /api/marketplace/buy` - Purchase credits

#### Auditor APIs
- `GET /api/auditor/history` - Get full transaction history

#### Admin APIs
- `GET /api/admin/users` - List all users, update roles, suspend/delete
- `GET /api/admin/monitor` - System statistics
- `GET /api/admin/analytics` - Graph data and analytics

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT, bcryptjs
- **Blockchain**: Ethereum, Solidity, ethers.js
- **Smart Contracts**: OpenZeppelin contracts
- **Development**: Hardhat, nodemon
- **Security**: Helmet, CORS, rate limiting

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- Git
- MetaMask or similar wallet (for blockchain interactions)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/greenh2_ledger

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d

   # Blockchain Configuration
   PRIVATE_KEY=your-private-key-here
   INFURA_URL=https://sepolia.infura.io/v3/your-project-id
   CONTRACT_ADDRESS=your-deployed-contract-address

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start MongoDB**
   ```bash
   # Start MongoDB service
   mongod
   ```

5. **Compile smart contracts**
   ```bash
   npm run compile
   ```

6. **Deploy smart contract** (for development)
   ```bash
   # Start local hardhat node
   npx hardhat node

   # In another terminal, deploy contract
   npm run deploy
   ```

7. **Start the development server**
   ```bash
   npm run dev
   ```

## 🧪 Testing

### API Testing
```bash
# Run tests
npm test

# Test specific endpoint
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "role": "Producer",
    "organization": "Test Org",
    "walletAddress": "0x1234567890123456789012345678901234567890"
  }'
```

### Smart Contract Testing
```bash
# Run hardhat tests
npx hardhat test

# Test on local network
npx hardhat test --network localhost
```

## 📊 Mock Data

The system automatically creates mock data for development:

### Users
- **Admin**: admin@greenh2ledger.com / admin123
- **Producer 1**: producer1@example.com / password123
- **Producer 2**: producer2@example.com / password123
- **Certifier 1**: certifier1@example.com / password123
- **Certifier 2**: certifier2@example.com / password123
- **Buyer 1**: buyer1@example.com / password123
- **Buyer 2**: buyer2@example.com / password123
- **Auditor 1**: auditor1@example.com / password123

### Sample Data
- 20 hydrogen credits with various production methods
- 30 transactions (mint, transfer, retire)
- Realistic metadata and pricing

## 🔐 Security Features

- **Password hashing** with bcryptjs
- **JWT token authentication**
- **Rate limiting** to prevent abuse
- **Input validation** and sanitization
- **CORS protection**
- **Helmet security headers**
- **Account lockout** after failed attempts
- **Role-based access control**

## 🌐 API Documentation

### Authentication Flow

1. **Register a new user**
   ```bash
   POST /api/auth/register
   {
     "email": "user@example.com",
     "password": "password123",
     "firstName": "John",
     "lastName": "Doe",
     "role": "Producer",
     "organization": "Green Energy Corp",
     "walletAddress": "0x1234567890123456789012345678901234567890"
   }
   ```

2. **Login to get JWT token**
   ```bash
   POST /api/auth/login
   {
     "email": "user@example.com",
     "password": "password123"
   }
   ```

3. **Use token in subsequent requests**
   ```bash
   GET /api/auth/me
   Authorization: Bearer <your-jwt-token>
   ```

### Credit Operations

1. **Submit production data** (Producer)
   ```bash
   POST /api/producer/submit
   Authorization: Bearer <token>
   {
     "amount": 1000,
     "productionMethod": "electrolysis",
     "energySource": "renewable",
     "carbonIntensity": 15,
     "location": {
       "country": "USA",
       "region": "California"
     }
   }
   ```

2. **Approve and mint credit** (Certifier)
   ```bash
   POST /api/certifier/approve
   Authorization: Bearer <token>
   {
     "creditId": "credit-id",
     "certificationDetails": {
       "standard": "ISO 14064-2",
       "certificateNumber": "CERT-001"
     }
   }
   ```

3. **List available credits** (Buyer)
   ```bash
   GET /api/marketplace/list
   Authorization: Bearer <token>
   ```

4. **Purchase credits** (Buyer)
   ```bash
   POST /api/marketplace/buy
   Authorization: Bearer <token>
   {
     "creditId": "credit-id",
     "amount": 500
   }
   ```

## 🔧 Development

### Project Structure
```
backend/
├── contracts/           # Solidity smart contracts
├── models/             # MongoDB models
├── routes/             # API routes
├── middleware/         # Express middleware
├── services/           # Business logic services
├── utils/              # Utility functions
├── scripts/            # Deployment scripts
├── test/               # Test files
├── server.js           # Main server file
├── hardhat.config.js   # Hardhat configuration
└── package.json        # Dependencies
```

### Adding New Features

1. **Create new model** in `models/`
2. **Add routes** in `routes/`
3. **Create middleware** if needed in `middleware/`
4. **Add business logic** in `services/`
5. **Write tests** in `test/`

### Database Schema

#### User Model
- Email, password, name, role
- Organization, wallet address
- Profile information
- Verification status

#### Credit Model
- Producer, certifier, amount
- Production metadata
- Blockchain transaction hash
- Status and ownership

#### Transaction Model
- Type (mint, transfer, retire)
- From/to addresses
- Blockchain details
- Metadata

## 🚀 Deployment

### Production Setup

1. **Set environment variables**
   ```env
   NODE_ENV=production
   MONGODB_URI=your-production-mongodb-uri
   JWT_SECRET=your-production-jwt-secret
   INFURA_URL=your-production-infura-url
   CONTRACT_ADDRESS=your-deployed-contract-address
   ```

2. **Deploy smart contract**
   ```bash
   npm run deploy --network sepolia
   ```

3. **Start production server**
   ```bash
   npm start
   ```

### Docker Deployment
```bash
# Build image
docker build -t greenh2-ledger-backend .

# Run container
docker run -p 5000:5000 greenh2-ledger-backend
```

## 📈 Monitoring

### Health Check
```bash
GET /api/health
```

### System Statistics
```bash
GET /api/admin/monitor
Authorization: Bearer <admin-token>
```

### Analytics
```bash
GET /api/admin/analytics
Authorization: Bearer <admin-token>
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Updates

Stay updated with the latest changes:
- Watch the repository
- Check release notes
- Follow the development blog

---

**GreenH2 Ledger** - Building the future of green hydrogen trading on the blockchain! 🌱⚡
