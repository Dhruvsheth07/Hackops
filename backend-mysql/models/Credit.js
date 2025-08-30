const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Credit = sequelize.define('Credit', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  producerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  certifierId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0.01
    }
  },
  location: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  productionDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  technology: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Electrolysis'
  },
  energySource: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'Renewable'
  },
  status: {
    type: DataTypes.ENUM('pending', 'available', 'sold', 'retired'),
    allowNull: false,
    defaultValue: 'pending'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00
  },
  currentOwnerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  originalOwnerId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  certificationDate: {
    type: DataTypes.DATE,
    allowNull: true
  },
  certificationNotes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  blockchainTokenId: {
    type: DataTypes.STRING(100),
    allowNull: true,
    unique: true
  }
}, {
  tableName: 'credits',
  indexes: [
    {
      fields: ['producerId']
    },
    {
      fields: ['status']
    },
    {
      fields: ['currentOwnerId']
    },
    {
      fields: ['blockchainTokenId']
    }
  ]
});

module.exports = Credit;
