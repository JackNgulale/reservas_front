// services/bookingService.ts
import { Booking, CreateBookingData } from '@/types';

// Simulação de banco de dados em memória
let bookings: Booking[] = [];
let nextId = 1;

export const bookingService = {
  async getAllBookings(): Promise<Booking[]> {
    // Simular delay de rede
    await new Promise(resolve => setTimeout(resolve, 100));
    return [...bookings];
  },

  async getBookingById(id: number): Promise<Booking | null> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return bookings.find(booking => booking.id === id) || null;
  },

  async createBooking(bookingData: CreateBookingData): Promise<Booking> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const newBooking: Booking = {
      id: nextId++,
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    bookings.push(newBooking);
    return newBooking;
  },

  async updateBooking(id: number, updates: Partial<Booking>): Promise<Booking | null> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const index = bookings.findIndex(booking => booking.id === id);
    
    if (index === -1) {
      return null;
    }

    const updatedBooking = {
      ...bookings[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    bookings[index] = updatedBooking;
    return updatedBooking;
  },

  async cancelBooking(id: number): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const index = bookings.findIndex(booking => booking.id === id);
    
    if (index === -1) {
      return false;
    }

    bookings.splice(index, 1);
    return true;
  },

  async getBookingsByCustomer(customerName: string): Promise<Booking[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return bookings.filter(booking => 
      booking.customerName.toLowerCase().includes(customerName.toLowerCase())
    );
  },
};