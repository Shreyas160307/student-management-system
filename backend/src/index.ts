import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import authRoutes from './routes/authRoutes';
import studentRoutes from './routes/studentRoutes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: '*',
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', message: 'Student Management System API is running smoothly' });
});

// Root fallback
app.get('/', (_req, res) => {
  res.send('Student Management System API - College AWT Mini Project');
});

// Initialize database and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`[Server] Running on http://localhost:${PORT}`);
    console.log(`[Server] Auth endpoints: http://localhost:${PORT}/api/auth`);
    console.log(`[Server] Student CRUD endpoints: http://localhost:${PORT}/api/students`);
  });
});
