const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  transactionId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  type: {
    type: String,
    enum: ['mint', 'transfer', 'retire', 'list', 'certify'],
    required: true
  },
  credit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Credit',
    required: true
  },
  from: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  to: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  amount: {
    type: Number,
    required: true,
    min: 0.01
  },
  price: {
    type: Number,
    min: 0,
    default: 0
  },
  currency: {
    type: String,
    default: 'USD',
    enum: ['USD', 'EUR', 'GBP']
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  blockchainTxHash: {
    type: String,
    required: true,
    unique: true
  },
  gasUsed: {
    type: Number,
    default: 0
  },
  gasPrice: {
    type: Number,
    default: 0
  },
  blockNumber: {
    type: Number
  },
  metadata: {
    notes: String,
    reason: String,
    certificationDetails: {
      standard: String,
      body: String,
      certificateNumber: String
    },
    productionDetails: {
      method: String,
      energySource: String,
      carbonIntensity: Number,
      location: {
        country: String,
        region: String,
        coordinates: {
          latitude: Number,
          longitude: Number
        }
      }
    }
  },
  audit: {
    auditedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    auditedAt: Date,
    auditNotes: String
  }
}, {
  timestamps: true
});

// Indexes for better query performance
transactionSchema.index({ type: 1, status: 1 });
transactionSchema.index({ from: 1, createdAt: -1 });
transactionSchema.index({ to: 1, createdAt: -1 });
transactionSchema.index({ credit: 1, createdAt: -1 });
transactionSchema.index({ blockchainTxHash: 1 });
transactionSchema.index({ createdAt: -1 });

// Pre-save middleware to generate transaction ID
transactionSchema.pre('save', function(next) {
  if (!this.transactionId) {
    this.transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  next();
});

// Virtual for total gas cost
transactionSchema.virtual('gasCost').get(function() {
  return this.gasUsed * this.gasPrice;
});

// Virtual for total transaction value
transactionSchema.virtual('totalValue').get(function() {
  return this.amount * this.price;
});

// Static method to find transactions by user
transactionSchema.statics.findByUser = function(userId) {
  return this.find({
    $or: [{ from: userId }, { to: userId }]
  })
  .populate('credit', 'creditId amount unit')
  .populate('from', 'firstName lastName organization')
  .populate('to', 'firstName lastName organization')
  .sort({ createdAt: -1 });
};

// Static method to find transactions by credit
transactionSchema.statics.findByCredit = function(creditId) {
  return this.find({ credit: creditId })
  .populate('from', 'firstName lastName organization')
  .populate('to', 'firstName lastName organization')
  .sort({ createdAt: -1 });
};

// Static method to get transaction statistics
transactionSchema.statics.getTransactionStats = function(startDate, endDate) {
  const matchStage = {};
  if (startDate && endDate) {
    matchStage.createdAt = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }

  return this.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          type: '$type',
          status: '$status'
        },
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        totalValue: { $sum: { $multiply: ['$amount', '$price'] } },
        totalGasCost: { $sum: { $multiply: ['$gasUsed', '$gasPrice'] } }
      }
    },
    {
      $group: {
        _id: '$_id.type',
        statuses: {
          $push: {
            status: '$_id.status',
            count: '$count',
            totalAmount: '$totalAmount',
            totalValue: '$totalValue',
            totalGasCost: '$totalGasCost'
          }
        },
        totalCount: { $sum: '$count' },
        totalAmount: { $sum: '$totalAmount' },
        totalValue: { $sum: '$totalValue' },
        totalGasCost: { $sum: '$totalGasCost' }
      }
    }
  ]);
};

// Static method to get daily transaction volume
transactionSchema.statics.getDailyVolume = function(days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return this.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate },
        status: 'completed'
      }
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
        },
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        totalValue: { $sum: { $multiply: ['$amount', '$price'] } }
      }
    },
    { $sort: { _id: 1 } }
  ]);
};

// Method to mark transaction as completed
transactionSchema.methods.markCompleted = function(blockNumber) {
  this.status = 'completed';
  this.blockNumber = blockNumber;
  return this.save();
};

// Method to mark transaction as failed
transactionSchema.methods.markFailed = function() {
  this.status = 'failed';
  return this.save();
};

module.exports = mongoose.model('Transaction', transactionSchema);
