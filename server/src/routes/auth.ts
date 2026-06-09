import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../db.js';
import { AppError } from '../middleware/errorHandler.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(['admin', 'doctor', 'lab', 'lawyer', 'employee']),
});

function signAccess(userId: string, role: string, email: string) {
  return jwt.sign({ userId, role, email }, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? '15m',
  } as jwt.SignOptions);
}

function signRefresh(userId: string) {
  return jwt.sign({ userId }, process.env.REFRESH_SECRET!, {
    expiresIn: process.env.REFRESH_EXPIRES_IN ?? '7d',
  } as jwt.SignOptions);
}

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  const body = registerSchema.parse(req.body);
  const exists = await prisma.user.findUnique({ where: { email: body.email } });
  if (exists) throw new AppError('Email already registered', 409, 'EMAIL_TAKEN');

  const hashed = await bcrypt.hash(body.password, 12);
  const user = await prisma.user.create({
    data: { name: body.name, email: body.email, password: hashed, role: body.role.toUpperCase() as any },
  });

  const accessToken = signAccess(user.id, user.role, user.email);
  const refreshToken = signRefresh(user.id);
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id } });

  res.status(201).json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role.toLowerCase() },
    accessToken,
    refreshToken,
  });
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  const body = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: body.email } });
  if (!user) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');

  const match = await bcrypt.compare(body.password, user.password);
  if (!match) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');

  const accessToken = signAccess(user.id, user.role, user.email);
  const refreshToken = signRefresh(user.id);
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id } });

  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role.toLowerCase() },
    accessToken,
    refreshToken,
  });
});

// POST /api/auth/refresh
router.post('/refresh', async (req: Request, res: Response) => {
  const { refreshToken } = req.body as { refreshToken?: string };
  if (!refreshToken) throw new AppError('Refresh token required', 400);

  const stored = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
  if (!stored) throw new AppError('Invalid refresh token', 401, 'TOKEN_INVALID');

  let payload: { userId: string };
  try {
    payload = jwt.verify(refreshToken, process.env.REFRESH_SECRET!) as { userId: string };
  } catch {
    await prisma.refreshToken.delete({ where: { token: refreshToken } });
    throw new AppError('Refresh token expired', 401, 'TOKEN_EXPIRED');
  }

  const user = await prisma.user.findUniqueOrThrow({ where: { id: payload.userId } });
  const newAccessToken = signAccess(user.id, user.role, user.email);

  res.json({ success: true, accessToken: newAccessToken });
});

// POST /api/auth/logout
router.post('/logout', authenticate, async (req: AuthRequest, res: Response) => {
  const { refreshToken } = req.body as { refreshToken?: string };
  if (refreshToken) {
    await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
  }
  res.json({ success: true });
});

// GET /api/auth/me
router.get('/me', authenticate, async (req: AuthRequest, res: Response) => {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user!.userId } });
  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role.toLowerCase() },
  });
});

export default router;
