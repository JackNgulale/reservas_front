'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useAuth } from '@/contexts/AuthContext';
import { useBalance } from '@/contexts/BalanceContext';
import { Button } from '@/components/ui/Button';
import { 
  Euro,
  ArrowLeft,
  CreditCard,
  Landmark,
  Smartphone,
  CheckCircle,
  ArrowUpCircle,
  ArrowDownCircle,
  Calendar,
  Filter,
} from 'lucide-react';

// Schema de validação
interface DepositFormData {
  amount: number;
  description: string;
  paymentMethod: string;
}

export default function AddBalancePage() {
  const { user } = useAuth();
  const { 
    balance, 
    transactions, 
    isLoading, 
    createTransaction, 
    fetchTransactions,
  } = useBalance();
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<DepositFormData>({
    defaultValues: {
      description: 'Depósito inicial',
      paymentMethod: 'card'
    }
  });

  const watchAmount = watch('amount');
  const watchPaymentMethod = watch('paymentMethod');

  // Carregar histórico de transações
  useEffect(() => {
    fetchTransactions();
  }, []);

  const quickAmounts = [500, 1000, 2000, 5000];

  const onSubmit = async (data: DepositFormData) => {
    if (!user?.id) {
      alert('Utilizador não identificado');
      return;
    }

    try {
      await createTransaction({
        userId: user.id,
        amount: data.amount,
        type: 'deposit',
        description: data.description
      });

      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        // Reset form
        setValue('amount', 0);
        setValue('description', 'Depósito inicial');
        setValue('paymentMethod', 'card');
      }, 3000);

    } catch (error) {
      console.error('Erro ao carregar saldo:', error);
      alert('Erro ao processar o depósito. Tente novamente.');
    }
  };

  const handleQuickAmount = (amount: number) => {
    setValue('amount', amount, { shouldValidate: true });
  };

  const handlePaymentMethod = (method: string) => {
    setValue('paymentMethod', method, { shouldValidate: true });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-AO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return `Kz ${amount.toFixed(2)}`.replace('.', ',');
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center max-w-sm w-full"
        >
          <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Depósito Realizado!
          </h2>
          <p className="text-gray-600 mb-6">
            Seu saldo foi atualizado com sucesso.
          </p>
          <Button
            onClick={() => setIsSuccess(false)}
            className="w-full"
          >
            Fazer Novo Depósito
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <button 
            onClick={() => window.history.back()}
            className="p-2 mr-3"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Carteira</h1>
        </div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center space-x-2 px-3 py-2 bg-white rounded-xl border border-gray-200"
        >
          <Filter className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">
            {showHistory ? 'Depositar' : 'Histórico'}
          </span>
        </button>
      </div>

      {/* Saldo Atual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Euro className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Saldo Actual</p>
              <p className="text-xl font-bold text-gray-900">
                Kz {Number(balance || 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {showHistory ? (
        /* Histórico de Transações */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-bold text-gray-900 mb-4">Histórico de Transações</h2>
          
          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-400 mb-3">
                <Calendar className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhuma transação
              </h3>
              <p className="text-gray-600 text-sm">
                Suas transações aparecerão aqui.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-xl"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      transaction.type === 'deposit' 
                        ? 'bg-emerald-100 text-emerald-600'
                        : 'bg-red-100 text-red-600'
                    }`}>
                      {transaction.type === 'deposit' ? (
                        <ArrowUpCircle className="w-5 h-5" />
                      ) : (
                        <ArrowDownCircle className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(transaction.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className={`text-right ${
                    transaction.type === 'deposit' 
                      ? 'text-emerald-600' 
                      : 'text-red-600'
                  }`}>
                    <p className="font-semibold text-sm">
                      {transaction.type === 'deposit' ? '+' : '-'}{formatCurrency(Math.abs(transaction.amount))}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {transaction.status || 'completed'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      ) : (
        /* Formulário de Depósito */
        <form onSubmit={handleSubmit(onSubmit)}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-4">Valor do Depósito</h2>
            
            {/* Valores Rápidos */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {quickAmounts.map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => handleQuickAmount(quickAmount)}
                  className={`p-3 rounded-xl border-2 text-center transition-all ${
                    watchAmount === quickAmount 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700' 
                      : 'border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="font-semibold">Kz {quickAmount}</span>
                </button>
              ))}
            </div>

            {/* Campo de Valor Personalizado */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ou insira um valor personalizado
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  Kz
                </span>
                <input
                  type="number"
                  {...register('amount', {
                    required: 'O valor é obrigatório',
                    min: {
                      value: 1,
                      message: 'O valor deve ser maior que 0'
                    },
                    valueAsNumber: true
                  })}
                  placeholder="0.00"
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              {errors.amount && (
                <p className="mt-1 text-sm text-red-600">{errors.amount.message}</p>
              )}
            </div>

            {/* Método de Pagamento */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Método de Pagamento</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'card', label: 'Cartão', icon: CreditCard },
                  { id: 'transfer', label: 'Transferência', icon: Landmark },
                  { id: 'mobile', label: 'Mobile', icon: Smartphone }
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => handlePaymentMethod(method.id)}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      watchPaymentMethod === method.id 
                        ? 'border-emerald-500 bg-emerald-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <method.icon className={`w-5 h-5 mx-auto mb-1 ${
                      watchPaymentMethod === method.id ? 'text-emerald-600' : 'text-gray-600'
                    }`} />
                    <span className={`text-xs font-medium ${
                      watchPaymentMethod === method.id ? 'text-emerald-700' : 'text-gray-700'
                    }`}>
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
              <input
                type="hidden"
                {...register('paymentMethod', { required: 'Selecione um método de pagamento' })}
              />
              {errors.paymentMethod && (
                <p className="mt-1 text-sm text-red-600">{errors.paymentMethod.message}</p>
              )}
            </div>

            {/* Descrição */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição (opcional)
              </label>
              <input
                type="text"
                {...register('description')}
                placeholder="Descrição do depósito"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>

            {/* Botão de Submissão */}
            <Button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="w-full py-3 text-lg"
              size="lg"
            >
              {isSubmitting || isLoading ? 'Processando...' : `Carregar Kz ${watchAmount || '0.00'}`}
            </Button>
          </motion.div>
        </form>
      )}

      {/* Informações de Segurança */}
      {!showHistory && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-50 rounded-2xl p-4 border border-blue-200"
        >
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">Pagamento Seguro</p>
              <p className="text-xs text-blue-700">
                Suas informações estão protegidas com criptografia de última geração.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}