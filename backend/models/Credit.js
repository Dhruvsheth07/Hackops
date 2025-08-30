const mongoose = require('mongoose');

const creditSchema = new mongoose.Schema({
  creditId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  producer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  certifier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0.01
  },
  unit: {
    type: String,
    default: 'kg',
    enum: ['kg', 'tonne', 'm3']
  },
  productionDate: {
    type: Date,
    required: true
  },
  certificationDate: {
    type: Date,
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'certified', 'listed', 'sold', 'retired', 'expired'],
    default: 'pending'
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
  currentOwner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  originalOwner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  blockchainTxHash: {
    type: String,
    required: true,
    unique: true
  },
  tokenId: {
    type: Number,
    required: true,
    unique: true
  },
  metadata: {
    productionMethod: {
      type: String,
      required: true,
      enum: ['electrolysis', 'steam_methane_reforming', 'biomass_gasification', 'photoelectrochemical']
    },
    energySource: {
      type: String,
      required: true,
      enum: ['renewable', 'nuclear', 'fossil_fuel', 'mixed']
    },
    carbonIntensity: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    location: {
      country: String,
      region: String,
      coordinates: {
        latitude: Number,
        longitude: Number
      }
    },
    facility: {
      name: String,
      capacity: Number,
      technology: String
    },
    certification: {
      standard: String,
      body: String,
      certificateNumber: String
    }
  },
  verification: {
    isVerified: {
      type: Boolean,
      default: false
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verifiedAt: Date,
    verificationNotes: String
  },
  audit: {
    lastAudited: Date,
    auditedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    auditNotes: String
  }
}, {
  timestamps: true
});

// Indexes for better query performance
creditSchema.index({ producer: 1, status: 1 });
creditSchema.index({ certifier: 1 });
creditSchema.index({ currentOwner: 1 });
creditSchema.index({ status: 1, price: 1 });
creditSchema.index({ productionDate: 1 });
creditSchema.index({ expiryDate: 1 });
creditSchema.index({ blockchainTxHash: 1 });
creditSchema.index({ tokenId: 1 });

// Virtual for credit age
creditSchema.virtual('age').get(function() {
  return Math.floor((Date.now() - this.productionDate.getTime()) / (1000 * 60 * 60 * 24));
});

// Virtual for days until expiry
creditSchema.virtual('daysUntilExpiry').get(function() {
  return Math.ceil((this.expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
});

// Virtual for is expired
creditSchema.virtual('isExpired').get(function() {
  return Date.now() > this.expiryDate.getTime();
});

// Pre-save middleware to generate credit ID
creditSchema.pre('save', function(next) {
  if (!this.creditId) {
    this.creditId = `H2C-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  }
  next();
});

// Static method to find available credits
creditSchema.statics.findAvailable = function() {
  return this.find({
    status: 'listed',
    expiryDate: { $gt: new Date() }
  }).populate('producer', 'firstName lastName organization');
};

// Static method to find credits by producer
creditSchema.statics.findByProducer = function(producerId) {
  return this.find({ producer: producerId }).populate('certifier', 'firstName lastName organization');
};

// Static method to find credits by owner
creditSchema.statics.findByOwner = function(ownerId) {
  return this.find({ currentOwner: ownerId }).populate('producer', 'firstName lastName organization');
};

// Static method to get system statistics
creditSchema.statics.getSystemStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        totalValue: { $sum: { $multiply: ['$amount', '$price'] } }
      }
    }
  ]);
};

// Method to transfer ownership
creditSchema.methods.transferOwnership = function(newOwnerId, transactionHash) {
  this.currentOwner = newOwnerId;
  this.blockchainTxHash = transactionHash;
  this.status = 'sold';
  return this.save();
};

// Method to retire credit
creditSchema.methods.retire = function(retirementReason) {
  this.status = 'retired';
  this.metadata.retirementReason = retirementReason;
  return this.save();
};

module.exports = mongoose.model('Credit', creditSchema);
