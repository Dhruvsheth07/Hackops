const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const Credit = require('../models/Credit');
const Transaction = require('../models/Transaction');

const router = express.Router();

/**
 * @route   POST /api/certifier/approve
 * @desc    Approve production and issue credits
 * @access  Private (Certifier only)
 */
router.post('/approve', [
  authenticateToken,
  authorizeRoles(['Certifier', 'Admin']),
  body('creditId')
    .isMongoId()
    .withMessage('Valid credit ID is required'),
  body('certificationDate')
    .isISO8601()
    .withMessage('Certification date must be a valid date'),
  body('certificationNotes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Certification notes must be less than 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { creditId, certificationDate, certificationNotes } = req.body;

    // Find the credit to certify
    const credit = await Credit.findById(creditId);
    if (!credit) {
      return res.status(404).json({
        success: false,
        message: 'Credit not found'
      });
    }

    if (credit.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Credit is not in pending status'
      });
    }

    // Update credit with certification details
    credit.certifier = req.user.userId;
    credit.certificationDate = new Date(certificationDate);
    credit.certificationNotes = certificationNotes;
    credit.status = 'available';
    credit.price = req.body.price || 50; // Default price per credit

    await credit.save();

    // Create certification transaction
    const transaction = new Transaction({
      type: 'certification',
      credit: creditId,
      from: credit.producer,
      to: credit.certifier,
      amount: credit.amount,
      price: credit.price,
      status: 'completed',
      metadata: {
        certificationNotes,
        certifierId: req.user.userId
      }
    });

    await transaction.save();

    res.json({
      success: true,
      message: 'Credit certified successfully',
      data: { credit, transaction }
    });

  } catch (error) {
    console.error('Certification error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   GET /api/certifier/pending
 * @desc    Get pending credits for certification
 * @access  Private (Certifier only)
 */
router.get('/pending', [
  authenticateToken,
  authorizeRoles(['Certifier', 'Admin'])
], async (req, res) => {
  try {
    const pendingCredits = await Credit.find({ 
      status: 'pending' 
    }).populate('producer', 'firstName lastName organization');

    res.json({
      success: true,
      data: { pendingCredits }
    });

  } catch (error) {
    console.error('Get pending credits error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
