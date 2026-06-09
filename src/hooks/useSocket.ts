import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useStore } from '../store';

const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api', '') ?? 'http://localhost:5000';

let socketInstance: Socket | null = null;

export function useSocket() {
  const { isAuthenticated, addNotification } = useStore();
  const connectedRef = useRef(false);

  useEffect(() => {
    if (!isAuthenticated) return;
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    if (connectedRef.current) return;

    socketInstance = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 2000,
    });

    socketInstance.on('connect', () => {
      connectedRef.current = true;
    });

    socketInstance.on('notification', (payload: { type: string; title: string; message: string }) => {
      addNotification(payload.title, payload.message);
    });

    socketInstance.on('disconnect', () => {
      connectedRef.current = false;
    });

    return () => {
      socketInstance?.disconnect();
      connectedRef.current = false;
    };
  }, [isAuthenticated]);

  return socketInstance;
}
