// components/BookingForm.tsx
'use client';

import { useState } from 'react';
import { useBooking } from '@/contexts/BookingContext';

export function BookingForm() {
  const { createBooking, loading, error } = useBooking();
  const [formData, setFormData] = useState({
    serviceId: 1,
    serviceName: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    date: '',
    time: '',
    duration: 60,
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBooking(formData);
      // Limpar formulário ou redirecionar
      alert('Reserva criada com sucesso!');
    } catch (err) {
      // Erro já é tratado no context
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500">{error}</div>}
      
      <input
        type="text"
        placeholder="Nome do cliente"
        value={formData.customerName}
        onChange={(e) => setFormData({...formData, customerName: e.target.value})}
        required
      />
      
      <input
        type="email"
        placeholder="Email"
        value={formData.customerEmail}
        onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
        required
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Criando...' : 'Fazer Reserva'}
      </button>
    </form>
  );
}