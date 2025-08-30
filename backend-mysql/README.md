# GreenH2 Ledger - MySQL Backend

A comprehensive blockchain-based hydrogen credit tracking system built with Node.js, Express, and MySQL.

## 🚀 Features

- **User Management**: Role-based authentication (Producer, Certifier, Buyer, Auditor, Admin)
- **Credit System**: Track hydrogen production, certification, and trading
- **Marketplace**: Buy and sell hydrogen credits
- **Audit Trail**: Complete transaction history and analytics
- **Admin Panel**: User management and system monitoring
- **JWT Authentication**: Secure API access with role-based permissions

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT + bcryptjs
- **Validation**: express-validator
- **Security**: Helmet, CORS, Rate Limiting

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## 🗄️ Database Setup

### Option 1: Install MySQL Locally

1. **Download MySQL Community Server**:
   - Go to: https://dev.mysql.com/downloads/mysql/
   - Download "MySQL Installer for Windows"
   - Run installer and choose "Developer Default"

2. **Set up MySQL**:
   - Set root password (save this!)
   - Create a database user for your app
   - Start MySQL service

### Option 2: Use XAMPP (Easiest)

1. **Download XAMPP**:
   - Go to: https://www.apachefriends.org/download.html
   - Download XAMPP for Windows
   - Install and start MySQL from XAMPP Control Panel

### Create Database

```sql
CREATE DATABASE greenh2_ledger;
CREATE USER 'greenh2_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON greenh2_ledger.* TO 'greenh2_user'@'localhost';
FLUSH PRIVILEGES;
```

## 🚀 Installation & Setup

1. **Clone/Download the project**:
   ```bash
   cd backend-mysql
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment**:
   ```bash
   # Copy environment file
   copy env.example .env
   
   # Edit .env with your MySQL credentials
   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=greenh2_ledger
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   JWT_SECRET=your-super-secret-jwt-key
   ```

4. **Start the server**:
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile

### Producer APIs
- `POST /api/producer/submit` - Submit production data
- `GET /api/producer/productions` - Get production history

### Certifier APIs
- `POST /api/certifier/approve` - Approve production & issue credits
- `GET /api/certifier/pending` - Get pending credits

### Buyer APIs
- `GET /api/buyer/available-credits` - List available credits
- `POST /api/buyer/purchase` - Purchase credits

### Auditor APIs
- `GET /api/auditor/history` - Get transaction history
- `GET /api/auditor/analytics` - Get system analytics

### Admin APIs
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/:userId/role` - Update user role
- `PUT /api/admin/users/:userId/status` - Update user status
- `GET /api/admin/monitor` - System monitoring

### Marketplace APIs
- `GET /api/marketplace/list` - List available credits
- `GET /api/marketplace/credits/:creditId` - Get credit details
- `GET /api/marketplace/stats` - Marketplace statistics

## 🔐 User Roles

- **Producer**: Submit hydrogen production data
- **Certifier**: Approve production and issue credits
- **Buyer**: Purchase credits from marketplace
- **Auditor**: View transaction history and analytics
- **Admin**: Manage users and monitor system

## 🗃️ Database Schema

### Users Table
- `id` (Primary Key)
- `firstName`, `lastName`
- `email` (Unique)
- `password` (Hashed)
- `role` (Producer/Certifier/Buyer/Auditor/Admin)
- `organization`
- `walletAddress` (Ethereum address)
- `isActive`
- `lastLogin`

### Credits Table
- `id` (Primary Key)
- `producerId` (Foreign Key to Users)
- `certifierId` (Foreign Key to Users)
- `amount`, `location`, `productionDate`
- `technology`, `energySource`
- `status` (pending/available/sold/retired)
- `price`, `currentOwnerId`, `originalOwnerId`
- `certificationDate`, `certificationNotes`
- `blockchainTokenId`

### Transactions Table
- `id` (Primary Key)
- `type` (production/certification/purchase/transfer/retirement)
- `creditId` (Foreign Key to Credits)
- `fromUserId`, `toUserId` (Foreign Keys to Users)
- `amount`, `price`
- `status` (pending/completed/failed/cancelled)
- `blockchainTxHash`
- `metadata` (JSON)

## 🧪 Testing

```bash
# Run tests
npm test

# Health check
curl http://localhost:5000/api/health
```

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers

## 🚀 Deployment

1. **Set production environment variables**
2. **Use PM2 or similar process manager**
3. **Set up reverse proxy (Nginx/Apache)**
4. **Configure SSL certificates**
5. **Set up database backups**

## 📝 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=production

# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=greenh2_ledger
DB_USER=your_db_user
DB_PASSWORD=your_db_password

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Blockchain (future use)
ETHEREUM_NETWORK=mainnet
CONTRACT_ADDRESS=
PRIVATE_KEY=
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
- Check the API documentation
- Review the error logs

## 🔮 Future Enhancements

- Smart contract integration
- Real-time notifications
- Advanced analytics dashboard
- Mobile app support
- Multi-language support
- Advanced reporting features
