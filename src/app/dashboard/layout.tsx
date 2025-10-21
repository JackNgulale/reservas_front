'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { redirect } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
      </div>
    );
  }

  if (!user) {
    redirect('/login');
  }

  // Redirecionar para a dashboard específica baseada no tipo de usuário
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    
    if (pathname === '/dashboard') {
      if (user.role === 'client') {
        redirect('/dashboard/client');
      } else {
        redirect('/dashboard/provider');
      }
    }
  }

  return <>{children}</>;
}