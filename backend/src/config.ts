import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.BACKEND_PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'https://adhikaribipul.com.np',
  rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
  rateLimitMaxRequests: 30, // max 30 inquiries per 15 min window
};
