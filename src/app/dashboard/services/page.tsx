'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Service } from '@/types';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      // Mock data - replace with actual API call
      const mockServices: Service[] = [
        {
          id: '1',
          title: 'Desenvolvimento Web',
          description: 'Criação de sites e aplicações web modernas',
          price: 500,
          providerId: '1',
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Design Gráfico',
          description: 'Criação de identidade visual e materiais gráficos',
          price: 300,
          providerId: '2',
          createdAt: new Date().toISOString(),
        },
      ];
      setServices(mockServices);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const hireService = async (serviceId: string) => {
    if (!user || user.type !== 'client') return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/services/hire', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ serviceId })
      });

      if (!response.ok) {
        throw new Error('Saldo insuficiente ou erro na contratação');
      }

      await fetchServices();
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Serviços Disponíveis</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-sm border p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {service.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-primary-600">
                  kz {service.price.toFixed(2)}
                </span>
                {user?.type === 'client' && (
                  <Button
                    onClick={() => hireService(service.id)}
                    className="bg-green-500 hover:bg-green-600"
                  >
                    Contratar
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}