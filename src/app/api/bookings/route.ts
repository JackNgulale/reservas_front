// app/api/bookings/route.ts
import { bookingService } from '@/lib/services/bookingService';
import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const bookings = await bookingService.getAllBookings();
    return NextResponse.json(bookings);
  } catch (error: any) {
    console.error('Erro ao buscar reservas:', error);
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const bookingData = await request.json();
    
    // Validação básica
    if (!bookingData.serviceId || !bookingData.date || !bookingData.customerName) {
      return NextResponse.json(
        { error: 'Dados incompletos para criar reserva' },
        { status: 400 }
      );
    }

    const newBooking = await bookingService.createBooking(bookingData);
    return NextResponse.json(newBooking, { status: 201 });
  } catch (error: any) {
    console.error('Erro ao criar reserva:', error);
    return NextResponse.json(
      { error: error.message || 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}