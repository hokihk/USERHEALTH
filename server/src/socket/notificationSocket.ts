import { Server as SocketServer, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { prisma } from '../db.js';

interface NotifyPayload {
  type: string;
  title: string;
  message: string;
  targetRoles?: string[];
  employeeId?: string;
}

let io: SocketServer | null = null;

export function initSocket(server: SocketServer) {
  io = server;

  io.use((socket: Socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;
    if (!token) return next(new Error('Authentication required'));
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string; role: string };
      (socket as any).user = payload;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = (socket as any).user as { userId: string; role: string };
    socket.join(`user:${user.userId}`);
    socket.join(`role:${user.role.toLowerCase()}`);

    socket.on('mark_read', async (notificationId: string) => {
      await prisma.notification.updateMany({
        where: { id: notificationId, userId: user.userId },
        data: { read: true, readAt: new Date() },
      });
    });

    socket.on('disconnect', () => {
      // cleanup handled by socket.io
    });
  });
}

export async function notifyClients(payload: NotifyPayload) {
  if (!io) return;

  const { type, title, message, targetRoles, employeeId } = payload;

  if (!targetRoles || targetRoles.length === 0) {
    io.emit('notification', { type, title, message, employeeId, createdAt: new Date() });
    return;
  }

  for (const role of targetRoles) {
    const users = await prisma.user.findMany({
      where: { role: role.toUpperCase() as any },
      select: { id: true },
    });

    for (const u of users) {
      await prisma.notification.create({
        data: { userId: u.id, type, title, message, employeeId: employeeId ?? null },
      });
      io.to(`user:${u.id}`).emit('notification', { type, title, message, employeeId, createdAt: new Date() });
    }
  }
}
