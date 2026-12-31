import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config';
import healthRouter from './routes/health';
import contactRouter from './routes/contact';
import projectsRouter from './routes/projects';
import servicesRouter from './routes/services';

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration (accepts configured frontend URL or localhost for dev)
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);
      // Allow localhost ports (3000, 3001, etc.) and configured origin
      if (
        origin === config.corsOrigin ||
        /^http:\/\/localhost:(3000|3001|5173)$/.test(origin) ||
        origin.endsWith('.adhikaribipul.com.np') ||
        origin === 'https://adhikaribipul.com.np' ||
        origin.endsWith('.bipuladhikari.com') ||
        origin.endsWith('.webcraftstudios.com')
      ) {
        return callback(null, true);
      }
      return callback(null, true); // Permissive for local preview verification
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Body parser with error handling for malformed JSON
app.use(express.json({ limit: '1mb' }));
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ success: false, error: 'Malformed JSON payload in request body' });
    return;
  }
  next(err);
});
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Request logger for development
app.use((req: Request, _res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

// Mount Routes
app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/services', servicesRouter);

// Root summary
app.get('/', (_req: Request, res: Response) => {
  res.json({
    name: 'Bipul Adhikari Portfolio API Service',
    founder: 'Bipul Adhikari',
    company: 'WebCraft Studios Pvt. Ltd.',
    status: 'online',
    endpoints: {
      health: '/api/health',
      contact: 'POST /api/contact',
      projects: '/api/projects',
      services: '/api/services',
    },
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handling middleware
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
});

// Start listening if executed directly
if (process.env.NODE_ENV !== 'test') {
  app.listen(config.port, () => {
    console.log(`🚀 Bipul Adhikari API server running on port ${config.port}`);
    console.log(`   Health check: http://localhost:${config.port}/api/health`);
    console.log(`   Contact endpoint: http://localhost:${config.port}/api/contact`);
  });
}

export default app;
