'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { 
  ArrowLeft,
  Calendar,
  Star,
  User,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';

// Ícone Kwanza alternativo
const KwanzaIcon = () => (
  <span className="font-bold text-xs">Kz</span>
);

interface ServiceHistory {
  id: number;
  serviceName: string;
  providerName: string;
  price: string;
  contractDate: string;
  status: 'completed' | 'cancelled' | 'in_progress' | 'pending';
  rating?: number;
  review?: string;
  completionDate?: string;
  category: string;
}

export default function ServiceHistoryPage() {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<ServiceHistory | null>(null);

  const formatCurrency = (value: string) => {
    return `Kz ${parseFloat(value).toLocaleString('pt-AO')}`;
  };

  // Dados mockados do histórico em Kz
  const serviceHistory: ServiceHistory[] = [
    {
      id: 1,
      serviceName: "Corte de Cabelo",
      providerName: "Tiago Mabango",
      price: "15000",
      contractDate: "2024-01-15",
      completionDate: "2024-01-15",
      status: "completed",
      rating: 5,
      review: "Excelente serviço, muito profissional!",
      category: "Beleza"
    },
    {
      id: 2,
      serviceName: "Design de Logo",
      providerName: "Ana Silva",
      price: "75000",
      contractDate: "2024-01-10",
      completionDate: "2024-01-12",
      status: "completed",
      rating: 4,
      review: "Bom trabalho, entrega dentro do prazo",
      category: "Design"
    },
    {
      id: 3,
      serviceName: "Aula de Guitarra",
      providerName: "Carlos Santos",
      price: "20000",
      contractDate: "2024-01-18",
      status: "in_progress",
      category: "Educação"
    },
    {
      id: 4,
      serviceName: "Manutenção de Computador",
      providerName: "João Pereira",
      price: "35000",
      contractDate: "2024-01-05",
      status: "cancelled",
      category: "Tecnologia"
    },
    {
      id: 5,
      serviceName: "Consultoria Marketing",
      providerName: "Maria Oliveira",
      price: "50000",
      contractDate: "2024-01-20",
      status: "pending",
      category: "Marketing"
    },
    {
      id: 6,
      serviceName: "Limpeza Residencial",
      providerName: "Sofia Costa",
      price: "25000",
      contractDate: "2024-01-08",
      completionDate: "2024-01-08",
      status: "completed",
      rating: 5,
      review: "Serviço impecável, super recomendo!",
      category: "Doméstico"
    }
  ];

  const filteredServices = selectedStatus === 'all' 
    ? serviceHistory 
    : serviceHistory.filter(service => service.status === selectedStatus);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'pending':
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return "Concluído";
      case 'cancelled':
        return "Cancelado";
      case 'in_progress':
        return "Em Andamento";
      case 'pending':
        return "Pendente";
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case 'cancelled':
        return "bg-red-50 text-red-700 border-red-200";
      case 'in_progress':
        return "bg-blue-50 text-blue-700 border-blue-200";
      case 'pending':
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-AO');
  };

  // Tela de Detalhes do Serviço
  if (selectedService) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button 
            onClick={() => setSelectedService(null)}
            className="p-2 mr-3"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Detalhes do Serviço</h1>
        </div>

        {/* Card do Serviço */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-4"
        >
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 flex-1">
              {selectedService.serviceName}
            </h2>
            <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(selectedService.status)}`}>
              {getStatusText(selectedService.status)}
            </div>
          </div>

          <p className="text-gray-600 mb-2">{selectedService.category}</p>

          <div className="flex items-center justify-between mb-6">
            <div className="text-2xl font-bold text-emerald-600">
              {formatCurrency(selectedService.price)}
            </div>
            {selectedService.rating && (
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-amber-400 fill-current" />
                <span className="text-lg font-medium text-gray-700">{selectedService.rating}</span>
              </div>
            )}
          </div>

          {/* Informações do Prestador */}
          <div className="border-t border-gray-200 pt-4 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Prestador</h3>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{selectedService.providerName}</p>
              </div>
            </div>
          </div>

          {/* Datas */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">Contratado em:</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {formatDate(selectedService.contractDate)}
              </span>
            </div>

            {selectedService.completionDate && (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Concluído em:</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(selectedService.completionDate)}
                </span>
              </div>
            )}
          </div>

          {/* Review */}
          {selectedService.review && (
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sua Avaliação</h3>
              <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                "{selectedService.review}"
              </p>
            </div>
          )}
        </motion.div>

        {/* Ações */}
        {selectedService.status === 'completed' && !selectedService.rating && (
          <Button className="w-full py-3 text-lg mb-4">
            Avaliar Serviço
          </Button>
        )}

        {(selectedService.status === 'in_progress' || selectedService.status === 'pending') && (
          <div className="space-y-3">
            <Button className="w-full py-3 text-lg" variant="outline">
              Enviar Mensagem
            </Button>
            <Button className="w-full py-3 text-lg" variant="destructive">
              Cancelar Serviço
            </Button>
          </div>
        )}
      </div>
    );
  }

  // Tela Principal - Lista de Histórico
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Histórico de Serviços
        </h1>
        <p className="text-gray-600">
          Todos os serviços que você contratou
        </p>
      </div>

      {/* Filtros */}
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
        {['all', 'completed', 'in_progress', 'pending', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              selectedStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            {status === 'all' ? 'Todos' : getStatusText(status)}
          </button>
        ))}
      </div>

      {/* Lista de Serviços */}
      <div className="space-y-4">
        {filteredServices.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedService(service)}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 active:scale-95 transition-transform"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {service.serviceName}
                </h3>
                <p className="text-gray-600 text-sm">{service.category}</p>
              </div>
              <div className="flex items-center space-x-2">
                {getStatusIcon(service.status)}
                <span className="text-sm font-medium text-gray-700">
                  {formatCurrency(service.price)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {service.providerName}
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(service.contractDate)}</span>
                </div>
                
                {service.rating && (
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700">{service.rating}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Badge de Status */}
            <div className="mt-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(service.status)}`}>
                {getStatusText(service.status)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Clock className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum serviço encontrado
          </h3>
          <p className="text-gray-600">
            {selectedStatus === 'all' 
              ? 'Você ainda não contratou nenhum serviço.'
              : `Nenhum serviço com status "${getStatusText(selectedStatus)}".`
            }
          </p>
        </div>
      )}
    </div>
  );
}