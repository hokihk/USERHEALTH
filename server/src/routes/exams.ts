import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../db.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';
import { notifyClients } from '../socket/notificationSocket.js';

const router = Router();
router.use(authenticate);

const createSchema = z.object({
  employeeId: z.string(),
  notes: z.string().optional(),
});

const decisionSchema = z.object({
  decision: z.enum(['FIT_TO_WORK', 'UNFIT_FOR_WORK', 'RESTRICTED_DUTIES', 'FURTHER_TESTS_REQUIRED']),
  notes: z.string().optional(),
});

// GET /api/exams
router.get('/', async (_req: AuthRequest, res: Response) => {
  const exams = await prisma.medicalExam.findMany({
    orderBy: { createdAt: 'desc' },
    include: { employee: { select: { id: true, name: true, jobTitle: true, company: true } }, labRequests: true },
  });
  res.json({ success: true, data: exams });
});

// GET /api/exams/:id
router.get('/:id', async (req: AuthRequest, res: Response) => {
  const exam = await prisma.medicalExam.findUniqueOrThrow({
    where: { id: req.params.id },
    include: { employee: true, labRequests: true },
  });
  res.json({ success: true, data: exam });
});

// POST /api/exams
router.post('/', authorize('doctor', 'admin'), async (req: AuthRequest, res: Response) => {
  const body = createSchema.parse(req.body);
  const exam = await prisma.medicalExam.create({
    data: { employeeId: body.employeeId, status: 'PENDING', notes: body.notes },
    include: { employee: { select: { name: true } } },
  });

  await notifyClients({
    type: 'EXAM_CREATED',
    title: 'New Medical Exam',
    message: `Exam initiated for ${exam.employee.name}`,
    targetRoles: ['doctor', 'admin'],
  });

  res.status(201).json({ success: true, data: exam });
});

// POST /api/exams/:id/decision
router.post('/:id/decision', authorize('doctor'), async (req: AuthRequest, res: Response) => {
  const body = decisionSchema.parse(req.body);
  const exam = await prisma.medicalExam.update({
    where: { id: req.params.id },
    data: { decision: body.decision, decisionNotes: body.notes, status: 'COMPLETED', completedAt: new Date() },
    include: { employee: { select: { id: true, name: true } } },
  });

  const isFit = body.decision === 'FIT_TO_WORK';
  await prisma.employee.update({
    where: { id: exam.employee.id },
    data: { status: isFit ? 'FIT' : 'UNFIT', lastExamDate: new Date() },
  });

  if (isFit) {
    await prisma.certificate.create({
      data: {
        employeeId: exam.employee.id,
        examId: exam.id,
        issuedBy: req.user!.userId,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        status: 'ACTIVE',
      },
    });
  }

  await notifyClients({
    type: 'EXAM_DECISION',
    title: 'Medical Decision Issued',
    message: `${exam.employee.name} declared ${body.decision.replace(/_/g, ' ')}`,
    targetRoles: ['admin', 'lawyer'],
    employeeId: exam.employee.id,
  });

  res.json({ success: true, data: exam });
});

export default router;
