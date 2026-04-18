'use client';

import { useEffect } from 'react';
import { useSocket } from '@/hooks/useSocket';

export default function SocketProvider() {
  const { socket, isConnected } = useSocket();

  useEffect(() => {
    if (socket && isConnected) {
      socket.on('notification', (data) => {
        // Here we could plug into a toast library like react-hot-toast or sonner
        alert(`New Notification: ${data.message}`);
      });
    }

    return () => {
      if (socket) {
        socket.off('notification');
      }
    };
  }, [socket, isConnected]);

  return null;
}
