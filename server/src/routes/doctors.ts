import { Router, Response } from 'express';
import { prisma } from '../db.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

router.get('/', async (_req: AuthRequest, res: Response) => {
  const doctors = await prisma.doctor.findMany({
    where: { active: true },
    orderBy: { name: 'asc' },
  });
  res.json({ success: true, data: doctors });
});

export default router;
