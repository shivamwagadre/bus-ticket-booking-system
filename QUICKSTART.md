# Quick Start Guide - Book My Ticket

## Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)
- npm or yarn

## Quick Setup (5 minutes)

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env
echo "MONGODB_URI=mongodb://localhost:27017/busbooking" >> .env
echo "JWT_SECRET=your_secret_key_here" >> .env

# Seed database with sample buses
npm run seed

# Start server
npm start
```

Backend runs on: `http://localhost:5000`

### 2. Frontend Setup

```bash
# Navigate to frontend (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs on: `http://localhost:3000`

### 3. Test the Application

1. Open `http://localhost:3000`
2. Click "Register" to create an account
3. Search for buses (e.g., Mumbai to Pune, tomorrow's date)
4. Select a bus and choose seats
5. Complete the booking

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally, or
- Update `MONGODB_URI` in `.env` with your MongoDB Atlas connection string

### Port Already in Use
- Change `PORT` in backend `.env` file
- Update frontend API calls if needed

### No Buses Found
- Run `npm run seed` in the backend directory
- Check if MongoDB connection is successful

## Default Routes
- Home: `/`
- Login: `/login`
- Register: `/register`
- Profile: `/profile` (requires login)
- Buses: `/buses`
- Seat Selection: `/bus/:id/seats` (requires login)
- Booking Confirmation: `/booking/:id/confirmation` (requires login)

## Sample User Credentials
You can register a new account or use these test credentials after seeding:
- Email: test@example.com (create your own)
- Password: (create your own)

## Need Help?
Check the main README.md for detailed documentation.

