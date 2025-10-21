import { NextRequest, NextResponse } from 'next/server';
import { serviceService } from '@/lib/services/serviceService';

export async function GET(request: NextRequest) {
  try {
    const services = await serviceService.getServices();
    return NextResponse.json(services);
  } catch (error: any) {
    console.error('API Route - Get services error:', error);
    
    const status = error.response?.status || 500;
    const message = error.response?.data?.message || 'Erro ao buscar serviços';

    return NextResponse.json(
      { error: message },
      { status }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { serviceId } = await request.json();

    if (!serviceId) {
      return NextResponse.json(
        { error: 'ID do serviço é obrigatório' },
        { status: 400 }
      );
    }

    const result = await serviceService.hireService(serviceId);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API Route - Hire service error:', error);
    
    const status = error.response?.status || 500;
    const message = error.response?.data?.message || 'Erro ao contratar serviço';

    return NextResponse.json(
      { error: message },
      { status }
    );
  }
}