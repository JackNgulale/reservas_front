import api from '../apiLib';

export interface TransactionData {
  userId: string;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'payment';
  description: string;
}

export interface Transaction {
  id: number;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'payment';
  description: string;
  createdAt: string;
}

class BalanceService {
  
 

  async createTransaction(transactionData: TransactionData): Promise<Transaction> {
    const response = await api.post(`/transactions`, transactionData);
    return response.data;
  }

  async  getUserBalance(userId: string): Promise<string> {
    const response = await api.get(`/transactions/${userId}`);
    return response.data.balance;
  }
}

export const balanceService = new BalanceService();