const User = require('./User');
const Credit = require('./Credit');
const Transaction = require('./Transaction');

// Define associations
User.hasMany(Credit, { 
  foreignKey: 'producerId', 
  as: 'producedCredits' 
});
Credit.belongsTo(User, { 
  foreignKey: 'producerId', 
  as: 'producer' 
});

User.hasMany(Credit, { 
  foreignKey: 'certifierId', 
  as: 'certifiedCredits' 
});
Credit.belongsTo(User, { 
  foreignKey: 'certifierId', 
  as: 'certifier' 
});

User.hasMany(Credit, { 
  foreignKey: 'currentOwnerId', 
  as: 'ownedCredits' 
});
Credit.belongsTo(User, { 
  foreignKey: 'currentOwnerId', 
  as: 'currentOwner' 
});

User.hasMany(Credit, { 
  foreignKey: 'originalOwnerId', 
  as: 'originalCredits' 
});
Credit.belongsTo(User, { 
  foreignKey: 'originalOwnerId', 
  as: 'originalOwner' 
});

Credit.hasMany(Transaction, { 
  foreignKey: 'creditId', 
  as: 'transactions' 
});
Transaction.belongsTo(Credit, { 
  foreignKey: 'creditId', 
  as: 'credit' 
});

User.hasMany(Transaction, { 
  foreignKey: 'fromUserId', 
  as: 'sentTransactions' 
});
Transaction.belongsTo(User, { 
  foreignKey: 'fromUserId', 
  as: 'fromUser' 
});

User.hasMany(Transaction, { 
  foreignKey: 'toUserId', 
  as: 'receivedTransactions' 
});
Transaction.belongsTo(User, { 
  foreignKey: 'toUserId', 
  as: 'toUser' 
});

module.exports = {
  User,
  Credit,
  Transaction
};
