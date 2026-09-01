const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');
module.exports = async function connectDatabase() {
  try { await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 }); console.log('MongoDB connected.'); }
  catch (error) { console.error('MongoDB connection failed:', error.message); process.exit(1); }
};
