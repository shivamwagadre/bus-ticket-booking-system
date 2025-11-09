# Book My Ticket - Bus Ticket Booking System

A full-stack bus ticket booking application built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- 🚌 **User Authentication**: Secure registration and login using Passport.js with JWT tokens
- 🔍 **Bus Search**: Search buses by route and date
- 💺 **Seat Selection**: Interactive seat selection with real-time availability
- 💳 **Payment Simulation**: Credit card payment UI using React Credit Cards
- 📧 **Booking Confirmation**: Instant booking confirmation with transaction ID
- 👤 **User Profile**: View profile information and booking history
- 🎨 **Modern UI**: Beautiful and responsive design with Bootstrap

## Technology Stack

### Frontend
- React.js 18.2.0
- React Router DOM 6.16.0
- Bootstrap 5.3.1 & React Bootstrap 2.8.0
- Axios 1.5.0
- React Credit Cards 0.8.3
- React Icons 4.11.0

### Backend
- Node.js
- Express.js 4.18.2
- MongoDB with Mongoose 7.5.0
- Passport.js 0.6.0 (JWT & Local Strategy)
- Bcryptjs 2.4.3 (Password Hashing)
- Express Validator 7.0.1

## Project Structure

```
bus-ticket-system/
├── backend/
│   ├── config/
│   │   └── passport.js          # Passport.js configuration
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Bus.js               # Bus model
│   │   └── Booking.js           # Booking model
│   ├── routes/
│   │   ├── users.js             # User authentication routes
│   │   ├── buses.js             # Bus routes
│   │   └── bookings.js          # Booking routes
│   ├── server.js                # Express server
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication context
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Profile.js
│   │   │   ├── BusList.js
│   │   │   ├── SeatSelection.js
│   │   │   └── BookingConfirmation.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/busbooking
JWT_SECRET=your_jwt_secret_key_change_this_in_production
```

For MongoDB Atlas, use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/busbooking
```

5. (Optional) Seed the database with sample buses:
```bash
npm run seed
```

6. Start the backend server:
```bash
npm start
# or for development with nodemon
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Start the Application**: 
   - Start the backend server (`cd backend && npm start`)
   - Start the frontend server (`cd frontend && npm start`)
   - Open `http://localhost:3000` in your browser

2. **Seed Sample Data** (Optional):
   - Run `npm run seed` in the backend directory to add sample buses

3. **Register/Login**: 
   - Create an account or login to existing account
   - Navigate to Register/Login page from the navigation bar

4. **Search Buses**: 
   - Enter origin, destination, and date on the home page
   - Click "Search Buses" to view available buses

5. **Select Bus**: 
   - Choose from available buses in the search results
   - Click "Select Seats" button

6. **Select Seats**: 
   - Click on available seats (green) to select
   - Selected seats turn blue
   - Booked seats are red and cannot be selected

7. **Enter Details**: 
   - Fill in passenger information (name, email, phone)
   - Enter payment card details (simulation only)
   - Click "Confirm Booking"

8. **Confirm Booking**: 
   - View booking confirmation with transaction ID
   - Print ticket or view booking details

9. **View Tickets**: 
   - Access booking history from the profile page
   - View all past and current bookings

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile (Protected)

### Buses
- `GET /api/buses` - Get all buses (with optional filters: from, to, date)
- `GET /api/buses/:id` - Get bus by ID
- `GET /api/buses/routes/list` - Get list of all routes
- `POST /api/buses` - Create a new bus (Admin)

### Bookings
- `POST /api/bookings` - Create a new booking (Protected)
- `GET /api/bookings` - Get user's bookings (Protected)
- `GET /api/bookings/:id` - Get booking by ID (Protected)

## Database Models

### User
- name, email, password, phone
- bookings (array of booking references)

### Bus
- busName, busNumber, from, to
- departureDate, departureTime, arrivalTime
- fare, totalSeats, availableSeats
- seats (array of seat objects with booking status)

### Booking
- userId, busId, seatNumbers
- passengerName, passengerEmail, passengerPhone
- totalFare, transactionId
- bookingDate, status

## Future Enhancements

- [ ] Real-time seat status updates using WebSockets
- [ ] Integration with secure payment gateways (Stripe, Razorpay)
- [ ] Email notifications for booking confirmations
- [ ] Mobile app version (React Native)
- [ ] Admin dashboard for bus management
- [ ] Booking cancellation and refund system
- [ ] Reviews and ratings system
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Acknowledgments

- MongoDB Documentation
- React.js Official Documentation
- Express.js Documentation
- Passport.js Guide
- Bootstrap Documentation

## Support

For support, email support@bookmyticket.com or open an issue in the repository.

---

**Note**: This is a demo project. For production use, ensure proper security measures, payment gateway integration, and environment variable protection.

