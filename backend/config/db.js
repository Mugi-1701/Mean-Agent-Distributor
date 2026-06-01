// Database connection using mongoose
const mongoose = require('mongoose');

// Connect to MongoDB using MONGO_URI in environment variables
const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is not defined in environment');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      // useNewUrlParser/useUnifiedTopology are not required in mongoose v6+
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
