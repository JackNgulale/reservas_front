'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useAuth } from './AuthContext';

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

interface BalanceContextType {
  balance: string;
  transactions: Transaction[];
  isLoading: boolean;
  createTransaction: (transactionData: TransactionData) => Promise<Transaction>;
  fetchTransactions: () => Promise<void>;
  refreshBalance: () => Promise<void>;
  updateUserBalance: (newBalance: string) => void;
}

const BalanceContext = createContext<BalanceContextType | undefined>(undefined);

interface BalanceProviderProps {
  children: ReactNode;
}

export function BalanceProvider({ children }: BalanceProviderProps) {
  const { user, updateUserBalance: updateAuthUserBalance } = useAuth();
  const [balance, setBalance] = useState<string>('0');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Função para atualizar o saldo do user no AuthContext e localStorage
  const updateUserBalance = (newBalance: string) => {
    // Atualizar no estado local do BalanceContext
    setBalance(newBalance);
    
    // Atualizar no AuthContext
    if (updateAuthUserBalance) {
      updateAuthUserBalance(Number(newBalance));
    }
    
    // Atualizar no localStorage
    if (user) {
      const updatedUser = { ...user, balance: newBalance };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const createTransaction = async (transactionData: TransactionData): Promise<Transaction> => {
    try {
      setIsLoading(true);
      
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      });

      if (!response.ok) {
        throw new Error('Erro ao criar transação');
      }

      const newTransaction: Transaction = await response.json();
      
      // Atualizar a lista de transações
      setTransactions(prev => [newTransaction, ...prev]);
      
      // Calcular novo saldo
      const currentBalance = parseFloat(balance || '0');
      const newBalanceAmount = currentBalance + transactionData.amount;
      const newBalanceString = newBalanceAmount.toFixed(2);
      
      // Atualizar o saldo em todos os lugares
      updateUserBalance(newBalanceString);
      
      return newTransaction;
      
    } catch (error) {
      console.error('Erro ao criar transação:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const fetchTransactions = async (): Promise<void> => {
    try {
      setIsLoading(true);
      
      if (!user?.id) {
        throw new Error('Usuário não autenticado');
      }

      // Passar o userId como query parameter
      const response = await fetch(`/api/transactions?userId=${user.id}`);
      
      if (!response.ok) {
        throw new Error('Erro ao carregar transações');
      }

      const userTransactions: Transaction[] = await response.json();
      setTransactions(userTransactions);
    } catch (error) {
      console.error('Erro ao carregar transações:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const refreshBalance = async (): Promise<void> => {
    try {
      if (!user?.id) {
        throw new Error('Usuário não autenticado');
      }

      // Passar o userId como query parameter
      const response = await fetch(`/api/balance?userId=${user.id}`);
      
      if (!response.ok) {
        throw new Error('Erro ao carregar saldo');
      }

      const balanceData = await response.json();
      updateUserBalance(balanceData.balance);
    } catch (error) {
      console.error('Erro ao atualizar saldo:', error);
    }
  };


  const value: BalanceContextType = {
    balance,
    transactions,
    isLoading,
    createTransaction,
    fetchTransactions,
    refreshBalance,
    updateUserBalance
  };

  return (
    <BalanceContext.Provider value={value}>
      {children}
    </BalanceContext.Provider>
  );
}

export function useBalance() {
  const context = useContext(BalanceContext);
  if (context === undefined) {
    throw new Error('useBalance must be used within a BalanceProvider');
  }
  return context;
}