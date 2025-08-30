const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { Credit, Transaction } = require('../models');
const { Op, sequelize } = require('sequelize');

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
      if (minPrice) query.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) query.price[Op.lte] = parseFloat(maxPrice);
    }
    
    if (location) {
      query.location = { [Op.like]: `%${location}%` };
    }
    
    if (technology) {
      query.technology = { [Op.like]: `%${technology}%` };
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

    const credit = await Credit.findByPk(creditId, {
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
      ]
    });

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
    const totalAvailable = await Credit.count({ where: { status: 'available' } });
    const totalSold = await Credit.count({ where: { status: 'sold' } });
    
    const priceStats = await Credit.findAll({
      where: { status: 'available' },
      attributes: [
        [sequelize.fn('AVG', sequelize.col('price')), 'avgPrice'],
        [sequelize.fn('MIN', sequelize.col('price')), 'minPrice'],
        [sequelize.fn('MAX', sequelize.col('price')), 'maxPrice']
      ]
    });

    const technologyStats = await Credit.findAll({
      where: { status: 'available' },
      attributes: [
        'technology',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['technology']
    });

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
