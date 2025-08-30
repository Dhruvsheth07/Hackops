const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const Credit = require('../models/Credit');
const Transaction = require('../models/Transaction');

const router = express.Router();

/**
 * @route   GET /api/marketplace/list
 * @desc    List available credits for purchase
 * @access  Public (but with optional authentication)
 */
router.get('/list', async (req, res) => {
  try {
    const { page = 1, limit = 20, minPrice, maxPrice, location, technology } = req.query;
    
    const query = { status: 'available' };
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }
    
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    if (technology) {
      query.technology = { $regex: technology, $options: 'i' };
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
        currentPage: parseInt(page),
        total
      }
    });

  } catch (error) {
    console.error('List credits error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   GET /api/marketplace/credits/:creditId
 * @desc    Get detailed information about a specific credit
 * @access  Public
 */
router.get('/credits/:creditId', async (req, res) => {
  try {
    const { creditId } = req.params;

    const credit = await Credit.findById(creditId)
      .populate('producer', 'firstName lastName organization')
      .populate('certifier', 'firstName lastName organization');

    if (!credit) {
      return res.status(404).json({
        success: false,
        message: 'Credit not found'
      });
    }

    res.json({
      success: true,
      data: { credit }
    });

  } catch (error) {
    console.error('Get credit details error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

/**
 * @route   GET /api/marketplace/stats
 * @desc    Get marketplace statistics
 * @access  Public
 */
router.get('/stats', async (req, res) => {
  try {
    const totalAvailable = await Credit.countDocuments({ status: 'available' });
    const totalSold = await Credit.countDocuments({ status: 'sold' });
    
    const priceStats = await Credit.aggregate([
      { $match: { status: 'available' } },
      { 
        $group: { 
          _id: null, 
          avgPrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' }
        } 
      }
    ]);

    const technologyStats = await Credit.aggregate([
      { $match: { status: 'available' } },
      { $group: { _id: '$technology', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      data: {
        totalAvailable,
        totalSold,
        priceStats: priceStats[0] || { avgPrice: 0, minPrice: 0, maxPrice: 0 },
        technologyStats
      }
    });

  } catch (error) {
    console.error('Get marketplace stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
