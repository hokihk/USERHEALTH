import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';
import { AppError } from '../middleware/errorHandler.js';

const router = Router();
router.use(authenticate);

const createSchema = z.object({
  name: z.string().min(2),
  jobTitle: z.string().min(1),
  email: z.string().email(),
  company: z.string().min(1),
  department: z.string().optional(),
  site: z.string().optional(),
  team: z.string().optional(),
  age: z.number().int().min(18).max(80).optional(),
  riskLevel: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
});

const updateSchema = createSchema.partial();

// GET /api/employees
router.get('/', async (_req: AuthRequest, res: Response) => {
  const employees = await prisma.employee.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { exams: true, appointments: true, certificates: true } } },
  });
  res.json({ success: true, data: employees });
});

// GET /api/employees/:id
router.get('/:id', async (req: AuthRequest, res: Response) => {
  const emp = await prisma.employee.findUniqueOrThrow({
    where: { id: req.params.id },
    include: {
      exams: { orderBy: { createdAt: 'desc' }, take: 5 },
      appointments: { orderBy: { date: 'desc' }, take: 5 },
      certificates: { where: { status: 'ACTIVE' } },
    },
  });
  res.json({ success: true, data: emp });
});

// POST /api/employees
router.post('/', authorize('admin', 'doctor'), async (req: AuthRequest, res: Response) => {
  const body = createSchema.parse(req.body);
  const emp = await prisma.employee.create({
    data: { ...body, status: 'PENDING' },
  });
  res.status(201).json({ success: true, data: emp });
});

// PUT /api/employees/:id
router.put('/:id', authorize('admin', 'doctor'), async (req: AuthRequest, res: Response) => {
  const body = updateSchema.parse(req.body);
  const emp = await prisma.employee.update({
    where: { id: req.params.id },
    data: body,
  });
  res.json({ success: true, data: emp });
});

// DELETE /api/employees/:id
router.delete('/:id', authorize('admin'), async (req: AuthRequest, res: Response) => {
  await prisma.employee.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

export default router;
