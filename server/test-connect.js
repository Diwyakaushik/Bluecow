import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;
console.log('Attempting connect with URI:', uri);

mongoose
  .connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Standalone test: Connected to MongoDB Atlas');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Standalone test: MongoDB connection error:', err);
    process.exit(1);
  });
