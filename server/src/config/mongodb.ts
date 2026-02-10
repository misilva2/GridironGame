import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

/**
 * MongoDB Configuration
 * 
 * Document database for flexible event trees, narrative content,
 * and dynamic game data that doesn't fit neatly into tables.
 */

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gridiron_legacy';

export const connectMongoDB = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB connection established');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error);
    throw error;
  }
};

// Graceful shutdown
mongoose.connection.on('disconnected', () => {
  console.log('MongoDB connection closed');
});

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  process.exit(0);
});
