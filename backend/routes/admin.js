const express = require('express');
const { authenticateToken, authorizeRoles } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Credit = require('../models/Credit');
const Transaction = require('../models/Transaction');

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
    const users = await User.find({}).select('-password');
    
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

    const user = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User role updated successfully',
      data: { user }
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
 * @route   GET /api/admin/monitor
 * @desc    Get system monitoring data (Admin only)
 * @access  Private (Admin only)
 */
router.get('/monitor', [
  authenticateToken,
  authorizeRoles(['Admin'])
], async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCredits = await Credit.countDocuments();
    const totalTransactions = await Transaction.countDocuments();
    
    const creditsByStatus = await Credit.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    const usersByRole = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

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
