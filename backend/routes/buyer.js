const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const Credit = require('../models/Credit');
const Transaction = require('../models/Transaction');

const router = express.Router();

/**
 * @route   GET /api/buyer/available-credits
 * @desc    Get available credits for purchase
 * @access  Private (Buyer only)
 */
router.get('/available-credits', [
  authenticateToken,
  authorizeRoles(['Buyer', 'Admin'])
], async (req, res) => {
  try {
    const { page = 1, limit = 10, minPrice, maxPrice, location } = req.query;
    
    const query = { status: 'available' };
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }
    
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const credits = await Credit.find(query)
      .populate('producer', 'firstName lastName organization')
      .populate('certifier', 'firstName lastName organization')
      .sort({ price: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Credit.countDocuments(query);

    res.json({
      success: true,
      data: {
        credits,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        total
      }
    });

  } catch (error) {
    console.error('Get available credits error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   POST /api/buyer/purchase
 * @desc    Purchase credits
 * @access  Private (Buyer only)
 */
router.post('/purchase', [
  authenticateToken,
  authorizeRoles(['Buyer', 'Admin']),
  body('creditId')
    .isMongoId()
    .withMessage('Valid credit ID is required'),
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { creditId, amount } = req.body;

    const credit = await Credit.findById(creditId);
    if (!credit) {
      return res.status(404).json({
        success: false,
        message: 'Credit not found'
      });
    }

    if (credit.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Credit is not available for purchase'
      });
    }

    if (amount > credit.amount) {
      return res.status(400).json({
        success: false,
        message: 'Purchase amount exceeds available credit amount'
      });
    }

    // Update credit ownership
    credit.currentOwner = req.user.userId;
    if (amount === credit.amount) {
      credit.status = 'sold';
    } else {
      credit.amount -= amount;
    }

    await credit.save();

    // Create purchase transaction
    const transaction = new Transaction({
      type: 'purchase',
      credit: creditId,
      from: credit.currentOwner,
      to: req.user.userId,
      amount,
      price: credit.price,
      status: 'completed',
      metadata: {
        purchaseDate: new Date(),
        buyerId: req.user.userId
      }
    });

    await transaction.save();

    res.json({
      success: true,
      message: 'Credits purchased successfully',
      data: { credit, transaction }
    });

  } catch (error) {
    console.error('Purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
