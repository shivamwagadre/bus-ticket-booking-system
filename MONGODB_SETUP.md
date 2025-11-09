# MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier available)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update `backend/.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/busbooking?retryWrites=true&w=majority
   ```
   Replace `username` and `password` with your Atlas credentials

## Option 2: Local MongoDB

1. Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Or run: `mongod` in a terminal
3. The default connection string in `.env` should work:
   ```
   MONGODB_URI=mongodb://localhost:27017/busbooking
   ```

## After Setup

1. Restart the backend server
2. Run the seed script to add sample buses:
   ```bash
   cd backend
   npm run seed
   ```

## Troubleshooting

- **Connection Refused**: Make sure MongoDB is running
- **Authentication Failed**: Check username/password in Atlas connection string
- **Network Error**: For Atlas, whitelist your IP address in Network Access settings


