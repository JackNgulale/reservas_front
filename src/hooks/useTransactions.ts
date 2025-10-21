'use client';

import { useState, useEffect } from 'react';
import { Transaction } from '@/types';
import { apiService } from '@/lib/api';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const hireService = async (serviceId: string) => {
    try {
      const transaction = await apiService.hireService(serviceId);
      setTransactions(prev => [transaction, ...prev]);
      return transaction;
    } catch (err) {
      throw err;
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    hireService,
  };
};