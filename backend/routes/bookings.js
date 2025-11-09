const express = require('express');
const router = express.Router();
const passport = require('passport');
const Booking = require('../models/Booking');
const Bus = require('../models/Bus');
const User = require('../models/User');
const { body, validationResult } = require('express-validator');

// Generate unique transaction ID
const generateTransactionId = () => {
  return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
};

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post(
  '/',
  passport.authenticate('jwt', { session: false }),
  [
    body('busId').notEmpty().withMessage('Bus ID is required'),
    body('seatNumbers').isArray({ min: 1 }).withMessage('At least one seat must be selected'),
    body('passengerName').notEmpty().withMessage('Passenger name is required'),
    body('passengerEmail').isEmail().withMessage('Valid email is required'),
    body('passengerPhone').notEmpty().withMessage('Passenger phone is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { busId, seatNumbers, passengerName, passengerEmail, passengerPhone } = req.body;

      // Find bus
      const bus = await Bus.findById(busId);
      if (!bus) {
        return res.status(404).json({ message: 'Bus not found' });
      }

      // Check if seats are available
      const unavailableSeats = [];
      for (const seatNum of seatNumbers) {
        const seat = bus.seats.find(s => s.seatNumber === seatNum);
        if (!seat || seat.isBooked) {
          unavailableSeats.push(seatNum);
        }
      }

      if (unavailableSeats.length > 0) {
        return res.status(400).json({
          message: 'Some seats are not available',
          unavailableSeats,
        });
      }

      // Calculate total fare
      const totalFare = bus.fare * seatNumbers.length;

      // Create booking
      const transactionId = generateTransactionId();
      const booking = new Booking({
        userId: req.user._id,
        busId,
        seatNumbers,
        passengerName,
        passengerEmail,
        passengerPhone,
        totalFare,
        transactionId,
      });

      await booking.save();

      // Update bus seats
      for (const seatNum of seatNumbers) {
        const seat = bus.seats.find(s => s.seatNumber === seatNum);
        if (seat) {
          seat.isBooked = true;
          seat.bookingId = booking._id;
        }
      }

      bus.availableSeats -= seatNumbers.length;
      await bus.save();

      // Update user bookings
      await User.findByIdAndUpdate(req.user._id, {
        $push: { bookings: booking._id },
      });

      // Populate booking details
      const bookingDetails = await Booking.findById(booking._id)
        .populate('busId')
        .populate('userId', 'name email phone');

      res.status(201).json(bookingDetails);
    } catch (error) {
      console.error('Create booking error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/bookings
// @desc    Get user's bookings
// @access  Private
router.get(
  '/',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const bookings = await Booking.find({ userId: req.user._id })
        .populate('busId')
        .sort({ bookingDate: -1 });

      res.json(bookings);
    } catch (error) {
      console.error('Get bookings error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private
router.get(
  '/:id',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const booking = await Booking.findById(req.params.id)
        .populate('busId')
        .populate('userId', 'name email phone');

      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }

      // Check if booking belongs to user
      if (booking.userId._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Access denied' });
      }

      res.json(booking);
    } catch (error) {
      console.error('Get booking error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;

