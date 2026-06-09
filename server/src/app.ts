import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'dotenv/config';

import authRoutes from './routes/auth.js';
import employeeRoutes from './routes/employees.js';
import examRoutes from './routes/exams.js';
import labRoutes from './routes/lab.js';
import appointmentRoutes from './routes/appointments.js';
import certificateRoutes from './routes/certificates.js';
import notificationRoutes from './routes/notifications.js';
import documentRoutes from './routes/documents.js';
import doctorRoutes from './routes/doctors.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(helmet({ crossOriginEmbedderPolicy: false }));
app.use(cors({
  origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use('/uploads', express.static(process.env.UPLOAD_DIR ?? 'uploads'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', ts: new Date() }));

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/lab-requests', labRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/doctors', doctorRoutes);

app.use(errorHandler);

export default app;
