import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import matchesRouter from './routes/matches.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (_req, res) => res.json({ message: 'Tic-Tac-Toe API is running' }));
app.use('/api/matches', matchesRouter);
const port = process.env.PORT || 5000;
if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB connected')).catch(err => console.error('MongoDB connection error:', err.message));
} else console.warn('MONGO_URI missing. API runs, but match history database is unavailable.');
app.listen(port, () => console.log(`API running at http://localhost:${port}`));
