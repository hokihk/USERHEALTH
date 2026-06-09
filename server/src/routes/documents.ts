import { Router, Response } from 'express';
import multer from 'multer';
import path from 'path';
import { prisma } from '../db.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';

const router = Router();
router.use(authenticate);

const storage = multer.diskStorage({
  destination: process.env.UPLOAD_DIR ?? 'uploads',
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });

// GET /api/documents
router.get('/', async (req: AuthRequest, res: Response) => {
  const docs = await prisma.document.findMany({
    where: { uploadedBy: req.user!.userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ success: true, data: docs });
});

// POST /api/documents
router.post('/', upload.single('file'), async (req: AuthRequest, res: Response) => {
  if (!req.file) throw new AppError('File is required', 400);
  const { name, type, employeeId } = req.body as { name: string; type: string; employeeId?: string };

  const doc = await prisma.document.create({
    data: {
      name: name ?? req.file.originalname,
      type: type ?? 'OTHER',
      filename: req.file.filename,
      size: req.file.size,
      mimeType: req.file.mimetype,
      employeeId: employeeId ?? null,
      uploadedBy: req.user!.userId,
    },
  });
  res.status(201).json({ success: true, data: doc });
});

// DELETE /api/documents/:id
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  const doc = await prisma.document.findUniqueOrThrow({ where: { id: req.params.id } });
  if (doc.uploadedBy !== req.user!.userId && req.user!.role !== 'ADMIN') {
    throw new AppError('Forbidden', 403);
  }
  await prisma.document.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

export default router;
