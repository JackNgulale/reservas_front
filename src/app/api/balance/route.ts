import { balanceService } from '@/lib/services/balanceService';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'UserId é obrigatório' },
        { status: 400 }
      );
    }

    // Buscar saldo do usuário usando o service
    const balance = await balanceService.getUserBalance(userId);
    
    return NextResponse.json({
      userId,
      balance,
      updatedAt: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Erro na API - buscar saldo:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}