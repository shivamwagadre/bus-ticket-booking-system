const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  busId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bus',
    required: true,
  },
  seatNumbers: [
    {
      type: String,
      required: true,
    },
  ],
  passengerName: {
    type: String,
    required: true,
  },
  passengerEmail: {
    type: String,
    required: true,
  },
  passengerPhone: {
    type: String,
    required: true,
  },
  totalFare: {
    type: Number,
    required: true,
  },
  transactionId: {
    type: String,
    unique: true,
    required: true,
  },
  bookingDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
});

module.exports = mongoose.model('Booking', bookingSchema);

