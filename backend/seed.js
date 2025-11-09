// Suppress specific deprecation warning (harmless, comes from dependencies)
const originalEmitWarning = process.emitWarning;
process.emitWarning = function(warning, ...args) {
  if (typeof warning === 'string' && warning.includes('punycode')) {
    return; // Suppress punycode deprecation warning
  }
  return originalEmitWarning.apply(process, [warning, ...args]);
};

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Bus = require('./models/Bus');

dotenv.config();

// Get dates for the next few days
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const dayAfter = new Date(today);
dayAfter.setDate(dayAfter.getDate() + 2);
const threeDays = new Date(today);
threeDays.setDate(threeDays.getDate() + 3);

// Sample bus data
const sampleBuses = [
  {
    busName: 'Volvo Express',
    busNumber: 'VOL001',
    from: 'Mumbai',
    to: 'Pune',
    departureDate: tomorrow,
    departureTime: '08:00',
    arrivalTime: '12:00',
    fare: 500,
    totalSeats: 40,
  },
  {
    busName: 'Luxury Bus',
    busNumber: 'LUX002',
    from: 'Mumbai',
    to: 'Pune',
    departureDate: tomorrow,
    departureTime: '10:00',
    arrivalTime: '14:00',
    fare: 600,
    totalSeats: 40,
  },
  {
    busName: 'Express Travels',
    busNumber: 'EXP003',
    from: 'Delhi',
    to: 'Jaipur',
    departureDate: dayAfter,
    departureTime: '06:00',
    arrivalTime: '11:00',
    fare: 450,
    totalSeats: 40,
  },
  {
    busName: 'City Express',
    busNumber: 'CIT004',
    from: 'Delhi',
    to: 'Jaipur',
    departureDate: dayAfter,
    departureTime: '14:00',
    arrivalTime: '19:00',
    fare: 400,
    totalSeats: 40,
  },
  {
    busName: 'Comfort Plus',
    busNumber: 'COM005',
    from: 'Bangalore',
    to: 'Chennai',
    departureDate: threeDays,
    departureTime: '09:00',
    arrivalTime: '14:00',
    fare: 550,
    totalSeats: 40,
  },
  {
    busName: 'Fast Track',
    busNumber: 'FAS006',
    from: 'Bangalore',
    to: 'Chennai',
    departureDate: threeDays,
    departureTime: '15:00',
    arrivalTime: '20:00',
    fare: 500,
    totalSeats: 40,
  },
  {
    busName: 'Royal Travels',
    busNumber: 'ROY007',
    from: 'Hyderabad',
    to: 'Vijayawada',
    departureDate: tomorrow,
    departureTime: '07:00',
    arrivalTime: '11:00',
    fare: 350,
    totalSeats: 40,
  },
  {
    busName: 'Premium Bus',
    busNumber: 'PRE008',
    from: 'Kolkata',
    to: 'Durgapur',
    departureDate: dayAfter,
    departureTime: '08:30',
    arrivalTime: '12:30',
    fare: 300,
    totalSeats: 40,
  },
];

async function seedDatabase() {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/busbooking';
    console.log('Connecting to MongoDB...');
    console.log('URI:', mongoURI.replace(/\/\/[^:]+:[^@]+@/, '//***:***@')); // Hide credentials in log
    
    // Connect to MongoDB
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ MongoDB Connected successfully\n');

    // Clear existing buses
    const deletedCount = await Bus.deleteMany({});
    console.log(`✓ Cleared ${deletedCount.deletedCount} existing bus(es)\n`);

    // Insert sample buses
    const result = await Bus.insertMany(sampleBuses);
    console.log(`✓ Inserted ${result.length} buses successfully\n`);
    
    // Display inserted buses
    console.log('Sample buses added:');
    result.forEach((bus, index) => {
      console.log(`  ${index + 1}. ${bus.busName} (${bus.busNumber}) - ${bus.from} to ${bus.to}`);
    });
    console.log('');

    // Close connection
    await mongoose.connection.close();
    console.log('✓ Database seeding completed successfully!');
    console.log('\nYou can now start the server with: npm start');
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Error seeding database:');
    console.error(error.message);
    if (error.message.includes('ECONNREFUSED') || error.message.includes('connect')) {
      console.error('\nPlease ensure MongoDB is running:');
      console.error('  - If using local MongoDB: Start MongoDB service');
      console.error('  - If using MongoDB Atlas: Check your connection string in .env file');
    }
    process.exit(1);
  }
}

seedDatabase();

