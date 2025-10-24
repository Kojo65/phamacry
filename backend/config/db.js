const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  try {
    // Check if MONGO_URI is defined
    if (!process.env.MONGO_URI) {
      console.log('MONGO_URI not defined. Running in mock mode.');
      return;
    }

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    isConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`MongoDB connection failed: ${error.message}`);
    console.log('Running in mock mode with sample data.');
    isConnected = false;
  }
};

// Export connection status
connectDB.isConnected = () => isConnected;

module.exports = connectDB;