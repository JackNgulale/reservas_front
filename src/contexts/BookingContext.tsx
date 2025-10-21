// contexts/BookingContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Booking, CreateBookingData, Service } from '@/types';

interface BookingContextType {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  fetchBookings: () => Promise<void>;
  createBooking: (bookingData: CreateBookingData) => Promise<Booking>;
  updateBooking: (id: number, updates: Partial<Booking>) => Promise<void>;
  cancelBooking: (id: number) => Promise<void>;
  getBookingById: (id: number) => Booking | undefined;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/bookings');
      
      if (!response.ok) {
        throw new Error('Erro ao carregar reservas');
      }

      const data = await response.json();
      setBookings(data);
    } catch (err: any) {
      console.error('Erro ao carregar reservas:', err);
      setError(err.message || 'Erro ao carregar reservas');
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData: CreateBookingData): Promise<Booking> => {
    try {
      setError(null);

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao criar reserva');
      }

      const newBooking = await response.json();
      
      // Atualizar lista de reservas
      setBookings(prev => [...prev, newBooking]);
      
      return newBooking;
    } catch (err: any) {
      console.error('Erro ao criar reserva:', err);
      setError(err.message || 'Erro ao criar reserva');
      throw err;
    }
  };

  const updateBooking = async (id: number, updates: Partial<Booking>) => {
    try {
      setError(null);

      const response = await fetch(`/api/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao atualizar reserva');
      }

      const updatedBooking = await response.json();
      
      // Atualizar lista de reservas
      setBookings(prev => 
        prev.map(booking => 
          booking.id === id ? updatedBooking : booking
        )
      );
    } catch (err: any) {
      console.error('Erro ao atualizar reserva:', err);
      setError(err.message || 'Erro ao atualizar reserva');
      throw err;
    }
  };

  const cancelBooking = async (id: number) => {
    try {
      setError(null);

      const response = await fetch(`/api/bookings/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erro ao cancelar reserva');
      }

      // Atualizar lista de reservas
      setBookings(prev => prev.filter(booking => booking.id !== id));
    } catch (err: any) {
      console.error('Erro ao cancelar reserva:', err);
      setError(err.message || 'Erro ao cancelar reserva');
      throw err;
    }
  };

  const getBookingById = (id: number): Booking | undefined => {
    return bookings.find(booking => booking.id === id);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <BookingContext.Provider
      value={{
        bookings,
        loading,
        error,
        fetchBookings,
        createBooking,
        updateBooking,
        cancelBooking,
        getBookingById,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};