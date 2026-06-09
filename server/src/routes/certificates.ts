import { Router, Response } from 'express';
import { prisma } from '../db.js';
import { authenticate, AuthRequest } from '../middleware/auth.js';
import { authorize } from '../middleware/roles.js';
import { AppError } from '../middleware/errorHandler.js';

const router = Router();
router.use(authenticate);

// GET /api/certificates
router.get('/', async (_req: AuthRequest, res: Response) => {
  const certs = await prisma.certificate.findMany({
    orderBy: { issuedAt: 'desc' },
    include: { employee: { select: { id: true, name: true, company: true, jobTitle: true } } },
  });
  res.json({ success: true, data: certs });
});

// GET /api/certificates/:id
router.get('/:id', async (req: AuthRequest, res: Response) => {
  const cert = await prisma.certificate.findUniqueOrThrow({
    where: { id: req.params.id },
    include: { employee: true },
  });
  res.json({ success: true, data: cert });
});

// PUT /api/certificates/:id/revoke
router.put('/:id/revoke', authorize('doctor', 'admin'), async (req: AuthRequest, res: Response) => {
  const cert = await prisma.certificate.findUniqueOrThrow({ where: { id: req.params.id } });
  if (cert.status !== 'ACTIVE') throw new AppError('Certificate is not active', 400);

  const updated = await prisma.certificate.update({
    where: { id: req.params.id },
    data: { status: 'REVOKED', revokedAt: new Date(), revokedBy: req.user!.userId },
  });

  await prisma.employee.update({
    where: { id: cert.employeeId },
    data: { status: 'UNFIT' },
  });

  res.json({ success: true, data: updated });
});

export default router;
