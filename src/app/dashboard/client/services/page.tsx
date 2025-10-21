'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { 
  Kz, // Vou assumir que você tem um ícone para Kwanza, senão use Dollar ou Euro mesmo
  Star,
  User,
  ArrowLeft
} from 'lucide-react';

// Se não tiver ícone Kz, use este componente alternativo
const KwanzaIcon = () => (
  <span className="font-bold text-sm">Kz</span>
);

interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  isActive: boolean;
  provider: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
}

export default function ClientDashboard() {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simular carregamento de serviços
  useEffect(() => {
    const fetchServices = async () => {
      try {
        // Mock data - substituir por API real
        const mockServices: Service[] = [
          {
            id: 7,
            name: "Corte de Cabelo",
            description: "Corte masculino ou feminino com estilo moderno",
            price: "15000", // Em Kz
            isActive: true,
            provider: {
              id: "0831661f-0eb6-4b64-84b6-e41683f3a203",
              fullName: "Tiago Mabango",
              email: "tiagomabango@example.com",
              role: "client"
            }
          },
          {
            id: 8,
            name: "Design de Logo",
            description: "Criação de identidade visual profissional",
            price: "75000", // Em Kz
            isActive: true,
            provider: {
              id: "1831661f-0eb6-4b64-84b6-e41683f3a203",
              fullName: "Ana Silva",
              email: "anasilva@example.com",
              role: "provider"
            }
          },
          {
            id: 9,
            name: "Aula de Guitarra",
            description: "Aulas particulares para todos os níveis",
            price: "20000", // Em Kz
            isActive: true,
            provider: {
              id: "2831661f-0eb6-4b64-84b6-e41683f3a203",
              fullName: "Carlos Santos",
              email: "carlos@example.com",
              role: "provider"
            }
          }
        ];
        
        setServices(mockServices);
      } catch (error) {
        console.error('Erro ao carregar serviços:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  const formatCurrency = (value: string) => {
    return `Kz ${parseFloat(value).toLocaleString('pt-AO')}`;
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
  };

  const handleBackToList = () => {
    setSelectedService(null);
  };

  const handleHireService = (service: Service) => {
    const servicePrice = parseFloat(service.price);
    const userBalance = parseFloat(user?.balance || '0');

    if (userBalance >= servicePrice) {
      alert(`Serviço "${service.name}" contratado com sucesso!`);
      // Aqui você implementaria a chamada à API
    } else {
      alert('Saldo insuficiente para contratar este serviço.');
    }
  };

  // Tela de Detalhes do Serviço
  if (selectedService) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        {/* Header */}
        <div className="flex items-center mb-6">
          <button 
            onClick={handleBackToList}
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
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {selectedService.name}
          </h2>
          <p className="text-gray-600 mb-4">{selectedService.description}</p>
          
          <div className="flex items-center justify-between mb-6">
            <div className="text-2xl font-bold text-emerald-600">
              {formatCurrency(selectedService.price)}
            </div>
            <div className="flex items-center space-x-1">
              <Star className="w-5 h-5 text-amber-400 fill-current" />
              <span className="text-lg font-medium text-gray-700">4.8</span>
            </div>
          </div>

          {/* Informações do Prestador */}
          <div className="border-t border-gray-200 pt-4 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Prestador</h3>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{selectedService.provider.fullName}</p>
                <p className="text-sm text-gray-600">{selectedService.provider.email}</p>
              </div>
            </div>
          </div>

          {/* Botão de Contratação */}
          <Button
            onClick={() => handleHireService(selectedService)}
            className="w-full py-3 text-lg"
            size="lg"
          >
            Contratar Serviço
          </Button>
        </motion.div>

        {/* Saldo Disponível */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 rounded-lg">
                <KwanzaIcon />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Seu Saldo</p>
                <p className="text-lg font-bold text-gray-900">
                  {formatCurrency(user?.balance || "0")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tela Principal - Lista de Serviços
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Serviços Disponíveis
        </h1>
        <p className="text-gray-600">
          Encontre os melhores profissionais
        </p>
      </div>

      {/* Saldo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <KwanzaIcon />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Saldo Disponível</p>
              <p className="text-xl font-bold text-gray-900">
                {formatCurrency(user?.balance || "0")}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lista de Serviços */}
      <div className="space-y-4">
        {isLoading ? (
          // Loading Skeleton
          [...Array(3)].map((_, index) => (
            <div key={index} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 animate-pulse">
              <div className="flex justify-between items-start mb-3">
                <div className="space-y-2">
                  <div className="h-6 bg-gray-200 rounded w-32"></div>
                  <div className="h-4 bg-gray-200 rounded w-48"></div>
                </div>
                <div className="h-6 bg-gray-200 rounded w-20"></div>
              </div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          ))
        ) : (
          services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleServiceSelect(service)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 active:scale-95 transition-transform"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {service.description}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-emerald-600">
                    {formatCurrency(service.price)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-600">
                    {service.provider.fullName}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-amber-400 fill-current" />
                  <span className="text-sm font-medium text-gray-700">4.8</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {!isLoading && services.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <User className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum serviço disponível
          </h3>
          <p className="text-gray-600">
            Volte em breve para conferir novos serviços.
          </p>
        </div>
      )}
    </div>
  );
}