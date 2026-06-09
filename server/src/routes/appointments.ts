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
  doctorId: z.string(),
  date: z.string().datetime(),
  notes: z.string().optional(),
});

// GET /api/appointments
router.get('/', async (_req: AuthRequest, res: Response) => {
  const appointments = await prisma.appointment.findMany({
    orderBy: { date: 'asc' },
    include: {
      employee: { select: { id: true, name: true, company: true } },
      doctor: { select: { id: true, name: true, specialty: true } },
    },
  });
  res.json({ success: true, data: appointments });
});

// POST /api/appointments
router.post('/', authorize('doctor', 'admin'), async (req: AuthRequest, res: Response) => {
  const body = createSchema.parse(req.body);
  const appointment = await prisma.appointment.create({
    data: { ...body, date: new Date(body.date), status: 'SCHEDULED' },
    include: {
      employee: { select: { name: true } },
      doctor: { select: { name: true } },
    },
  });

  await notifyClients({
    type: 'APPOINTMENT_SCHEDULED',
    title: 'Appointment Scheduled',
    message: `${appointment.employee.name} with ${appointment.doctor.name}`,
    targetRoles: ['employee', 'doctor'],
    employeeId: body.employeeId,
  });

  res.status(201).json({ success: true, data: appointment });
});

// PUT /api/appointments/:id
router.put('/:id', authorize('doctor', 'admin'), async (req: AuthRequest, res: Response) => {
  const { status, notes } = req.body as { status?: string; notes?: string };
  const appointment = await prisma.appointment.update({
    where: { id: req.params.id },
    data: { status: status as any, notes },
  });
  res.json({ success: true, data: appointment });
});

// DELETE /api/appointments/:id
router.delete('/:id', authorize('doctor', 'admin'), async (req: AuthRequest, res: Response) => {
  await prisma.appointment.delete({ where: { id: req.params.id } });
  res.json({ success: true });
});

export default router;
