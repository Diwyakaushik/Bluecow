import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import healthRouter from './routes/health.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI || MONGODB_URI.includes('<')) {
  console.warn('Skipping MongoDB connect: MONGODB_URI is not set or contains placeholder values. Update server/.env with your Atlas URI');
} else {
  mongoose
    .connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((err) => console.error('MongoDB connection error:', err));
}

app.use('/health', healthRouter);

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Bluecow API' });
});

// Touch point: log when env updated so nodemon restarts when this file is changed
console.log('Server starting; NODE_ENV=', process.env.NODE_ENV || 'development');

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
