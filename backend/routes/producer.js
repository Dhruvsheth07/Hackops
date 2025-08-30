const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const Credit = require('../models/Credit');
const Transaction = require('../models/Transaction');

const router = express.Router();

/**
 * @route   POST /api/producer/submit
 * @desc    Submit hydrogen production data
 * @access  Private (Producer only)
 */
router.post('/submit', [
  authenticateToken,
  authorizeRoles(['Producer', 'Admin']),
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  body('location')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Location must be between 2 and 200 characters'),
  body('productionDate')
    .isISO8601()
    .withMessage('Production date must be a valid date'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const {
      amount,
      location,
      productionDate,
      description,
      technology,
      energySource
    } = req.body;

    // Create production record
    const production = new Credit({
      producer: req.user.userId,
      amount,
      location,
      productionDate: new Date(productionDate),
      description,
      technology: technology || 'Electrolysis',
      energySource: energySource || 'Renewable',
      status: 'pending',
      price: 0,
      currentOwner: req.user.userId,
      originalOwner: req.user.userId
    });

    await production.save();

    res.status(201).json({
      success: true,
      message: 'Production data submitted successfully',
      data: { production }
    });

  } catch (error) {
    console.error('Production submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   GET /api/producer/productions
 * @desc    Get producer's production history
 * @access  Private (Producer only)
 */
router.get('/productions', [
  authenticateToken,
  authorizeRoles(['Producer', 'Admin'])
], async (req, res) => {
  try {
    const productions = await Credit.find({ 
      producer: req.user.userId 
    }).sort({ productionDate: -1 });

    res.json({
      success: true,
      data: { productions }
    });

  } catch (error) {
    console.error('Get productions error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
