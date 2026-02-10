import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler';
import playerRoutes from './routes/playerRoutes';
import careerRoutes from './routes/careerRoutes';
import authRoutes from './routes/authRoutes';
import saveRoutes from './routes/saveRoutes';

// Load environment variables
dotenv.config();

/**
 * Gridiron Legacy API Server
 * 
 * "Behind every great game is a rock-solid backend."
 * 
 * This server handles:
 * - Player data persistence
 * - Career progression calculations
 * - Cloud saves and leaderboards
 * - Event simulation and narrative generation
 * 
 * Built with the same discipline and precision we expect from our players.
 */

const app: Application = express();
const PORT = process.env.PORT || 3001;

// ============================================================================
// Middleware Configuration
// ============================================================================

// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

// Request logging
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Compression
app.use(compression());

// ============================================================================
// Routes
// ============================================================================

app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Gridiron Legacy API',
    version: '0.1.0',
    status: 'operational',
    endpoints: {
      health: '/health',
      auth: '/api/auth',
      players: '/api/players',
      career: '/api/career',
      saves: '/api/saves',
    },
  });
});

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/career', careerRoutes);
app.use('/api/saves', saveRoutes);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: 'Route not found',
    message: 'The requested endpoint does not exist',
  });
});

// Error handling middleware
app.use(errorHandler);

// ============================================================================
// Server Initialization
// ============================================================================

const server = app.listen(PORT, () => {
  console.log('');
  console.log('🏈 ============================================== 🏈');
  console.log('     GRIDIRON LEGACY API SERVER');
  console.log('🏈 ============================================== 🏈');
  console.log('');
  console.log(`   Server running on port ${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   API URL: http://localhost:${PORT}`);
  console.log('');
  console.log('   "Every legend needs a solid foundation."');
  console.log('');
  console.log('🏈 ============================================== 🏈');
  console.log('');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});

export default app;
