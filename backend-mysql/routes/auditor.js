const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { Transaction, Credit, User } = require('../models');
const { Op, sequelize } = require('sequelize');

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
      if (startDate) query.createdAt[Op.gte] = new Date(startDate);
      if (endDate) query.createdAt[Op.lte] = new Date(endDate);
    }

    const transactions = await Transaction.findAndCountAll({
      where: query,
      include: [
        {
          model: Credit,
          as: 'credit',
          attributes: ['amount', 'location', 'technology']
        },
        {
          model: User,
          as: 'fromUser',
          attributes: ['firstName', 'lastName', 'organization']
        },
        {
          model: User,
          as: 'toUser',
          attributes: ['firstName', 'lastName', 'organization']
        }
      ],
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit),
      offset: (parseInt(page) - 1) * parseInt(limit)
    });

    res.json({
      success: true,
      data: {
        transactions: transactions.rows,
        totalPages: Math.ceil(transactions.count / limit),
        currentPage: parseInt(page),
        total: transactions.count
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
    const totalCredits = await Credit.count();
    const totalTransactions = await Transaction.count();
    const totalUsers = await User.count();
    
    const creditsByStatus = await Credit.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status']
    });
    
    const transactionsByType = await Transaction.findAll({
      attributes: [
        'type',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['type']
    });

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
