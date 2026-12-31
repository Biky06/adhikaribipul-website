import rateLimit from 'express-rate-limit';
import { config } from '../config';

export const contactRateLimiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMaxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many inquiries sent from this IP address. Please try again later or reach out directly via email.',
  },
});
