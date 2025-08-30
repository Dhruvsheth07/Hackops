const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware to authenticate JWT token
 */
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token required'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if user still exists and is active
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // Add user info to request
    req.user = {
      userId: user._id,
      email: user.email,
      role: user.role,
      walletAddress: user.walletAddress,
      isVerified: user.isVerified
    };

    next();

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired'
      });
    }

    console.error('Authentication error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/**
 * Middleware to authorize specific roles
 */
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required roles: ${roles.join(', ')}`
      });
    }

    next();
  };
};

/**
 * Middleware to check if user is verified
 */
const requireVerification = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
  }

  if (!req.user.isVerified) {
    return res.status(403).json({
      success: false,
      message: 'Account verification required'
    });
  }

  next();
};

/**
 * Middleware to check if user owns the resource or is admin
 */
const authorizeResource = (resourceModel, resourceIdParam = 'id') => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required'
        });
      }

      // Admin can access all resources
      if (req.user.role === 'Admin') {
        return next();
      }

      const resourceId = req.params[resourceIdParam];
      const resource = await resourceModel.findById(resourceId);

      if (!resource) {
        return res.status(404).json({
          success: false,
          message: 'Resource not found'
        });
      }

      // Check if user owns the resource
      const ownerField = resource.owner ? 'owner' : 'producer';
      if (resource[ownerField].toString() === req.user.userId.toString()) {
        return next();
      }

      return res.status(403).json({
        success: false,
        message: 'Access denied. You do not own this resource.'
      });

    } catch (error) {
      console.error('Resource authorization error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  };
};

/**
 * Middleware to check if user can perform action on credit
 */
const authorizeCreditAction = (action) => {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Authentication required'
        });
      }

      const Credit = require('../models/Credit');
      const creditId = req.params.creditId || req.body.creditId;
      
      if (!creditId) {
        return res.status(400).json({
          success: false,
          message: 'Credit ID required'
        });
      }

      const credit = await Credit.findById(creditId);
      if (!credit) {
        return res.status(404).json({
          success: false,
          message: 'Credit not found'
        });
      }

      // Admin can perform all actions
      if (req.user.role === 'Admin') {
        return next();
      }

      // Check role-based permissions
      switch (action) {
        case 'mint':
          if (req.user.role !== 'Certifier') {
            return res.status(403).json({
              success: false,
              message: 'Only certifiers can mint credits'
            });
          }
          break;

        case 'transfer':
          if (req.user.role !== 'Producer' && req.user.role !== 'Buyer') {
            return res.status(403).json({
              success: false,
              message: 'Only producers and buyers can transfer credits'
            });
          }
          // Check if user owns the credit
          if (credit.currentOwner.toString() !== req.user.userId.toString()) {
            return res.status(403).json({
              success: false,
              message: 'You can only transfer credits you own'
            });
          }
          break;

        case 'retire':
          if (req.user.role !== 'Producer' && req.user.role !== 'Buyer') {
            return res.status(403).json({
              success: false,
              message: 'Only producers and buyers can retire credits'
            });
          }
          // Check if user owns the credit
          if (credit.currentOwner.toString() !== req.user.userId.toString()) {
            return res.status(403).json({
              success: false,
              message: 'You can only retire credits you own'
            });
          }
          break;

        case 'certify':
          if (req.user.role !== 'Certifier') {
            return res.status(403).json({
              success: false,
              message: 'Only certifiers can certify credits'
            });
          }
          break;

        case 'view':
          // Producers can view their own credits
          if (req.user.role === 'Producer' && credit.producer.toString() === req.user.userId.toString()) {
            return next();
          }
          // Buyers can view credits they own
          if (req.user.role === 'Buyer' && credit.currentOwner.toString() === req.user.userId.toString()) {
            return next();
          }
          // Certifiers can view credits they certified
          if (req.user.role === 'Certifier' && credit.certifier.toString() === req.user.userId.toString()) {
            return next();
          }
          // Auditors can view all credits
          if (req.user.role === 'Auditor') {
            return next();
          }
          
          return res.status(403).json({
            success: false,
            message: 'Access denied to view this credit'
          });

        default:
          return res.status(400).json({
            success: false,
            message: 'Invalid action'
          });
      }

      next();

    } catch (error) {
      console.error('Credit authorization error:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  };
};

module.exports = {
  authenticateToken,
  authorizeRoles,
  requireVerification,
  authorizeResource,
  authorizeCreditAction
};
