const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const Credit = require('../models/Credit');
const User = require('../models/User');

const router = express.Router();

/**
 * @route   GET /api/auditor/history
 * @desc    Get full transaction history
 * @access  Private (Auditor only)
 */
router.get('/history', [
  authenticateToken,
  authorizeRoles(['Auditor', 'Admin'])
], async (req, res) => {
  try {
    const { page = 1, limit = 50, type, status, startDate, endDate } = req.query;
    
    const query = {};
    
    if (type) query.type = type;
    if (status) query.status = status;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const transactions = await Transaction.find(query)
      .populate('credit', 'amount location technology')
      .populate('from', 'firstName lastName organization')
      .populate('to', 'firstName lastName organization')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Transaction.countDocuments(query);

    res.json({
      success: true,
      data: {
        transactions,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        total
      }
    });

  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   GET /api/auditor/analytics
 * @desc    Get system analytics for auditing
 * @access  Private (Auditor only)
 */
router.get('/analytics', [
  authenticateToken,
  authorizeRoles(['Auditor', 'Admin'])
], async (req, res) => {
  try {
    const totalCredits = await Credit.countDocuments();
    const totalTransactions = await Transaction.countDocuments();
    const totalUsers = await User.countDocuments();
    
    const creditsByStatus = await Credit.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    const transactionsByType = await Transaction.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      data: {
        totalCredits,
        totalTransactions,
        totalUsers,
        creditsByStatus,
        transactionsByType
      }
    });

  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
