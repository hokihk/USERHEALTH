import http from 'http';
import { Server as SocketServer } from 'socket.io';
import 'dotenv/config';
import app from './app.js';
import { initSocket } from './socket/notificationSocket.js';
import { prisma } from './db.js';

const PORT = Number(process.env.PORT) || 5000;

const httpServer = http.createServer(app);

const io = new SocketServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
    credentials: true,
  },
  transports: ['websocket', 'polling'],
});

initSocket(io);

httpServer.listen(PORT, async () => {
  console.log(`\n🚀  Server running on http://localhost:${PORT}`);
  console.log(`🔌  Socket.io ready`);
  try {
    await prisma.$connect();
    console.log(`🗄️   Database connected\n`);
  } catch {
    console.warn(`⚠️   Database not connected — start MySQL and run 'npm run db:migrate'\n`);
  }
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  httpServer.close(() => process.exit(0));
});
