const mongoose = require('mongoose');

const connectDb = async () => {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/student_db';

  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connection established');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDb;
