import { balanceService } from '@/lib/services/balanceService';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const transactionData = await request.json();
    
    // Validar dados obrigatórios
    if (!transactionData.userId || !transactionData.amount || !transactionData.type) {
      return NextResponse.json(
        { error: 'Dados incompletos' },
        { status: 400 }
      );
    }

    // Usar o service para criar a transação
    const newTransaction = await balanceService.createTransaction(transactionData);
    
    return NextResponse.json(newTransaction, { status: 201 });
    
  } catch (error) {
    console.error('Erro na API - criar transação:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Aqui você pode extrair o userId do token JWT ou dos parâmetros
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'UserId é obrigatório' },
        { status: 400 }
      );
    }

    // Em uma implementação real, você buscaria as transações do usuário
    // Por enquanto, retornaremos um array vazio ou mock data
    /* const transactions = await balanceService.createTransaction(); */
    
   /*  return NextResponse.json(transactions); */
    
  } catch (error) {
    console.error('Erro na API - buscar transações:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}