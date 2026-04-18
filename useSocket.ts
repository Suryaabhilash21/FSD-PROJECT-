import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/useAuthStore';

let socket: Socket;

export const useSocket = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [isConnected, setIsConnected] = useState(false);
  
  useEffect(() => {
    if (isAuthenticated && !socket) {
      socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000', {
        withCredentials: true,
      });

      socket.on('connect', () => {
        setIsConnected(true);
        if (user) {
          // Identify user for targeted notifications
          socket.emit('identify', user._id);
        }
      });

      socket.on('disconnect', () => {
        setIsConnected(false);
      });
    }

    return () => {
      if (socket && !isAuthenticated) {
        socket.disconnect();
        socket = undefined as any;
      }
    };
  }, [isAuthenticated, user]);

  return { socket, isConnected };
};
