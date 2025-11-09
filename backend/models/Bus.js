const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  seatNumber: {
    type: String,
    required: true,
  },
  isBooked: {
    type: Boolean,
    default: false,
  },
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    default: null,
  },
});

const busSchema = new mongoose.Schema({
  busName: {
    type: String,
    required: true,
  },
  busNumber: {
    type: String,
    required: true,
    unique: true,
  },
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  departureDate: {
    type: Date,
    required: true,
  },
  departureTime: {
    type: String,
    required: true,
  },
  arrivalTime: {
    type: String,
    required: true,
  },
  fare: {
    type: Number,
    required: true,
  },
  totalSeats: {
    type: Number,
    default: 40,
  },
  availableSeats: {
    type: Number,
    default: 40,
  },
  seats: [seatSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Initialize seats when bus is created
busSchema.pre('save', function(next) {
  if (this.isNew && this.seats.length === 0) {
    const seatLayout = [];
    for (let i = 1; i <= this.totalSeats; i++) {
      seatLayout.push({
        seatNumber: i.toString().padStart(2, '0'),
        isBooked: false,
      });
    }
    this.seats = seatLayout;
    this.availableSeats = this.totalSeats;
  }
  next();
});

module.exports = mongoose.model('Bus', busSchema);

