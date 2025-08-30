const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const { Credit, Transaction } = require('../models');
const { Op } = require('sequelize');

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
      if (minPrice) query.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) query.price[Op.lte] = parseFloat(maxPrice);
    }
    
    if (location) {
      query.location = { [Op.like]: `%${location}%` };
    }

    const credits = await Credit.findAndCountAll({
      where: query,
      include: [
        {
          model: require('../models').User,
          as: 'producer',
          attributes: ['firstName', 'lastName', 'organization']
        },
        {
          model: require('../models').User,
          as: 'certifier',
          attributes: ['firstName', 'lastName', 'organization']
        }
      ],
      order: [['price', 'ASC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit)
    });

    res.json({
      success: true,
      data: {
        credits: credits.rows,
        totalPages: Math.ceil(credits.count / limit),
        currentPage: parseInt(page),
        total: credits.count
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
    .isInt()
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

    const credit = await Credit.findByPk(creditId);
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
    if (amount === credit.amount) {
      await credit.update({
        currentOwnerId: req.user.userId,
        status: 'sold'
      });
    } else {
      await credit.update({
        currentOwnerId: req.user.userId,
        amount: credit.amount - amount
      });
    }

    // Create purchase transaction
    const transaction = await Transaction.create({
      type: 'purchase',
      creditId: creditId,
      fromUserId: credit.currentOwnerId,
      toUserId: req.user.userId,
      amount,
      price: credit.price,
      status: 'completed',
      metadata: {
        purchaseDate: new Date(),
        buyerId: req.user.userId
      }
    });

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
