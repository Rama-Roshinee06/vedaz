import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [bookedSlots, setBookedSlots] = useState(new Set());

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('slot_booked', ({ expertId, bookingDate, timeSlot }) => {
      const slotKey = `${expertId}_${bookingDate}_${timeSlot}`;
      setBookedSlots(prev => new Set([...prev, slotKey]));
    });

    return () => newSocket.close();
  }, []);

  const isSlotBooked = (expertId, bookingDate, timeSlot) => {
    const slotKey = `${expertId}_${bookingDate}_${timeSlot}`;
    return bookedSlots.has(slotKey);
  };

  return (
    <SocketContext.Provider value={{ socket, isSlotBooked }}>
      {children}
    </SocketContext.Provider>
  );
};
