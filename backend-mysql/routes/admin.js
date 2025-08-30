const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const { User, Credit, Transaction } = require('../models');
const { sequelize } = require('sequelize');

const router = express.Router();

/**
 * @route   GET /api/admin/users
 * @desc    Get all users (Admin only)
 * @access  Private (Admin only)
 */
router.get('/users', [
  authenticateToken,
  authorizeRoles(['Admin'])
], async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    
    res.json({
      success: true,
      data: { users }
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   PUT /api/admin/users/:userId/role
 * @desc    Update user role (Admin only)
 * @access  Private (Admin only)
 */
router.put('/users/:userId/role', [
  authenticateToken,
  authorizeRoles(['Admin']),
  body('role')
    .isIn(['Producer', 'Certifier', 'Buyer', 'Auditor', 'Admin'])
    .withMessage('Invalid role')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { userId } = req.params;
    const { role } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await user.update({ role });

    res.json({
      success: true,
      message: 'User role updated successfully',
      data: { user: user.getPublicProfile() }
    });

  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   PUT /api/admin/users/:userId/status
 * @desc    Update user status (Admin only)
 * @access  Private (Admin only)
 */
router.put('/users/:userId/status', [
  authenticateToken,
  authorizeRoles(['Admin']),
  body('isActive')
    .isBoolean()
    .withMessage('isActive must be a boolean')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { userId } = req.params;
    const { isActive } = req.body;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await user.update({ isActive });

    res.json({
      success: true,
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      data: { user: user.getPublicProfile() }
    });

  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   GET /api/admin/monitor
 * @desc    Get system monitoring data (Admin only)
 * @access  Private (Admin only)
 */
router.get('/monitor', [
  authenticateToken,
  authorizeRoles(['Admin'])
], async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalCredits = await Credit.count();
    const totalTransactions = await Transaction.count();
    
    const creditsByStatus = await Credit.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status']
    });
    
    const usersByRole = await User.findAll({
      attributes: [
        'role',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['role']
    });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalCredits,
        totalTransactions,
        creditsByStatus,
        usersByRole
      }
    });

  } catch (error) {
    console.error('Get monitoring data error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
