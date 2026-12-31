import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { saveInquiry, getInquiries } from '../storage/inquiries';
import { Inquiry } from '../types';
import { contactRateLimiter } from '../middleware/rateLimiter';

const router = Router();

const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().max(150).optional(),
  projectType: z.string().min(1, 'Please specify a project type'),
  budget: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(3000),
  // Honeypot field for bot spam detection (must be empty from genuine human users)
  _hp_company: z.string().optional(),
});

router.post('/', contactRateLimiter, async (req: Request, res: Response): Promise<void> => {
  try {
    const parseResult = ContactSchema.safeParse(req.body);

    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors,
      });
      return;
    }

    const { name, email, subject, projectType, budget, message, _hp_company } = parseResult.data;

    // Honeypot trap: if bot filled this invisible field, pretend success silently without storing
    if (_hp_company && _hp_company.trim().length > 0) {
      console.warn('Bot spam submission detected via honeypot field. Dropping silently.');
      res.status(200).json({
        success: true,
        message: 'Your message has been received.',
      });
      return;
    }

    const newInquiry: Inquiry = {
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      email,
      subject: subject || 'Project Collaboration Inquiry',
      projectType,
      budget: budget || 'Flexible / Discussion',
      message,
      createdAt: new Date().toISOString(),
      ipAddress: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown',
      userAgent: req.headers['user-agent'] || 'unknown',
    };

    await saveInquiry(newInquiry);

    res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Bipul will review your message and reply promptly.',
      inquiryId: newInquiry.id,
    });
  } catch (error) {
    console.error('Error handling contact submission:', error);
    res.status(500).json({
      success: false,
      error: 'An internal error occurred while processing your message. Please reach out directly to contact@bipuladhikari.com',
    });
  }
});

// Admin review route (for verification / testing)
router.get('/', async (_req: Request, res: Response) => {
  const inquiries = await getInquiries();
  res.json({
    total: inquiries.length,
    inquiries,
  });
});

export default router;
