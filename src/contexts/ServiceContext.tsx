'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { Service } from '@/types';

interface ServiceContextType {
  services: Service[];
  loading: boolean;
  error: string | null;
  fetchServices: () => Promise<void>;
  hireService: (serviceId: number) => Promise<void>;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

export const ServiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get<Service[]>('/api/services');
      console.log('Serviços carregados:', response.data);
      setServices(response.data);
    } catch (err: any) {
      console.error('Erro ao carregar serviços:', err);
      setError(
        err.response?.data?.message ||
        err.message ||
        'Erro ao carregar serviços'
      );
    } finally {
      setLoading(false);
    }
  };

  const hireService = async (serviceId: number) => {
    try {
      const response = await axios.post('/api/services', { serviceId });

      // Atualizar lista após contratar serviço
      await fetchServices();

      return response.data;
    } catch (err: any) {
      console.error('Erro ao contratar serviço:', err);
      throw new Error(
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.message ||
        'Erro ao contratar serviço'
      );
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <ServiceContext.Provider
      value={{
        services,
        loading,
        error,
        fetchServices,
        hireService,
      }}
    >
      {children}
    </ServiceContext.Provider>
  );
};

export const useService = () => {
  const context = useContext(ServiceContext);
  if (context === undefined) {
    throw new Error('useService must be used within a ServiceProvider');
  }
  return context;
};
