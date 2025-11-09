const express = require('express');
const router = express.Router();
const Bus = require('../models/Bus');
const { body, validationResult } = require('express-validator');

// @route   GET /api/buses
// @desc    Get all buses or filter by from/to/date
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { from, to, date } = req.query;
    let query = {};

    if (from) query.from = new RegExp(from, 'i');
    if (to) query.to = new RegExp(to, 'i');
    if (date) {
      console.log('Incoming search date:', date);
      const searchDate = new Date(date + 'T00:00:00.000Z');
      console.log('Parsed search date:', searchDate);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.departureDate = {
        $gte: searchDate,
        $lt: nextDay,
      };
      console.log('Date query:', JSON.stringify(query.departureDate));
    }

    const buses = await Bus.find(query).sort({ departureTime: 1 });
    res.json(buses);
  } catch (error) {
    console.error('Get buses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/buses/:id
// @desc    Get bus by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) {
      return res.status(404).json({ message: 'Bus not found' });
    }
    res.json(bus);
  } catch (error) {
    console.error('Get bus error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/buses
// @desc    Create a new bus (Admin function)
// @access  Public (should be protected in production)
router.post(
  '/',
  [
    body('busName').notEmpty().withMessage('Bus name is required'),
    body('busNumber').notEmpty().withMessage('Bus number is required'),
    body('from').notEmpty().withMessage('From location is required'),
    body('to').notEmpty().withMessage('To location is required'),
    body('departureDate').notEmpty().withMessage('Departure date is required'),
    body('departureTime').notEmpty().withMessage('Departure time is required'),
    body('arrivalTime').notEmpty().withMessage('Arrival time is required'),
    body('fare').isNumeric().withMessage('Fare must be a number'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const bus = new Bus(req.body);
      await bus.save();
      res.status(201).json(bus);
    } catch (error) {
      console.error('Create bus error:', error);
      if (error.code === 11000) {
        return res.status(400).json({ message: 'Bus number already exists' });
      }
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/buses/routes/list
// @desc    Get list of all available routes
// @access  Public
router.get('/routes/list', async (req, res) => {
  try {
    const routes = await Bus.distinct('from');
    const destinations = await Bus.distinct('to');
    res.json({ from: routes, to: destinations });
  } catch (error) {
    console.error('Get routes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

