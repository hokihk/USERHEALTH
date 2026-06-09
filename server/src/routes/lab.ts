import { Router, Response } from 'express';
import { z } from 'zod';
import multer from 'multer';
import path from 'path';
import { prisma } from '../db.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';
import { AppError } from '../middleware/errorHandler.js';
import { notifyClients } from '../socket/notificationSocket.js';

const router = Router();
router.use(authenticate);

const storage = multer.diskStorage({
  destination: process.env.UPLOAD_DIR ?? 'uploads',
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.pdf', '.jpg', '.jpeg', '.png', '.dcm'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
      cb(null, true);
    } else {
      cb(new AppError('File type not allowed', 400));
    }
  },
});

const createSchema = z.object({
  examId: z.string(),
  employeeId: z.string(),
  testType: z.string().min(1),
  priority: z.enum(['NORMAL', 'URGENT', 'EMERGENCY']).default('NORMAL'),
  notes: z.string().optional(),
});

// GET /api/lab-requests
router.get('/', async (_req: AuthRequest, res: Response) => {
  const requests = await prisma.labRequest.findMany({
    orderBy: { createdAt: 'desc' },
    include: { employee: { select: { id: true, name: true, company: true } } },
  });
  res.json({ success: true, data: requests });
});

// POST /api/lab-requests
router.post('/', authorize('doctor'), async (req: AuthRequest, res: Response) => {
  const body = createSchema.parse(req.body);
  const request = await prisma.labRequest.create({
    data: { ...body, status: 'PENDING', requestedBy: req.user!.userId },
    include: { employee: { select: { name: true } } },
  });

  await prisma.medicalExam.update({
    where: { id: body.examId },
    data: { status: 'LAB_REQUIRED' },
  });

  await notifyClients({
    type: 'LAB_REQUEST',
    title: 'New Lab Request',
    message: `${body.testType} ordered for ${request.employee.name}`,
    targetRoles: ['lab'],
  });

  res.status(201).json({ success: true, data: request });
});

// PUT /api/lab-requests/:id/result
router.put('/:id/result', authorize('lab'), upload.single('file'), async (req: AuthRequest, res: Response) => {
  const { interpretation, values } = req.body as { interpretation?: string; values?: string };

  const updated = await prisma.labRequest.update({
    where: { id: req.params.id },
    data: {
      status: 'RESULT_UPLOADED',
      resultFile: req.file?.filename,
      interpretation,
      values: values ? JSON.parse(values) : undefined,
      completedAt: new Date(),
      processedBy: req.user!.userId,
    },
    include: { employee: { select: { name: true } } },
  });

  await notifyClients({
    type: 'LAB_RESULT',
    title: 'Lab Result Uploaded',
    message: `Results ready for ${updated.employee.name}`,
    targetRoles: ['doctor'],
    employeeId: updated.employeeId,
  });

  res.json({ success: true, data: updated });
});

// PUT /api/lab-requests/:id/status
router.put('/:id/status', authorize('lab'), async (req: AuthRequest, res: Response) => {
  const { status } = req.body as { status: string };
  const updated = await prisma.labRequest.update({
    where: { id: req.params.id },
    data: { status: status as any },
  });
  res.json({ success: true, data: updated });
});

export default router;
