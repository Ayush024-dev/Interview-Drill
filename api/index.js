import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import connectDB from './config/db.js';
import drillRoutes from './routes/drillRoutes.js';
import { errorHandler } from './middlewares/errorMiddleware.js';
import { apiLimiter } from './utils/rateLimiter.js';
import cookieParser from 'cookie-parser';
import './config/passport.js';


dotenv.config({
  path: './.env'
});
const app = express();
const PORT = process.env.PORT || 8080;

// Connect DB
connectDB();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(helmet());
app.use(cookieParser());

// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie']
}));

// Routes
app.use('/api', apiLimiter);
app.use('/api/drills', drillRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Error handler
app.use(errorHandler);

import userRoutes from './routes/userRoutes.js';
import attemptRoutes from './routes/attemptRoutes.js';
import authRoutes from './routes/authRoutes.js';

app.use('/api/me', userRoutes);
app.use('/api/attempts', attemptRoutes);
app.use('/api/auth', authRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // console.log('Environment variables:');
  // console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? 'SET' : 'NOT SET');
  // console.log('GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? 'SET' : 'NOT SET');
  // console.log('GOOGLE_CALLBACK_URL:', process.env.GOOGLE_CALLBACK_URL);
  // console.log('Available routes:');
  // console.log('- /api/auth/google');
  // console.log('- /api/auth/google/callback');
  // console.log('- /api/drills');
});
