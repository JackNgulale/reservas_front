'use client';

import { useState, useEffect } from 'react';
import { Service } from '@/types';
import { apiService } from '@/lib/api';

export const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getServices();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createService = async (serviceData: { title: string; description: string; price: number }) => {
    try {
      const newService = await apiService.createService(serviceData);
      setServices(prev => [...prev, newService]);
      return newService;
    } catch (err) {
      throw err;
    }
  };

  const updateService = async (id: string, serviceData: { title?: string; description?: string; price?: number }) => {
    try {
      const updatedService = await apiService.updateService(id, serviceData);
      setServices(prev => prev.map(service => 
        service.id === id ? updatedService : service
      ));
      return updatedService;
    } catch (err) {
      throw err;
    }
  };

  const deleteService = async (id: string) => {
    try {
      await apiService.deleteService(id);
      setServices(prev => prev.filter(service => service.id !== id));
    } catch (err) {
      throw err;
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return {
    services,
    loading,
    error,
    fetchServices,
    createService,
    updateService,
    deleteService,
  };
};