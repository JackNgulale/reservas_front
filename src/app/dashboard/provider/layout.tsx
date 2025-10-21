'use client';

import React from 'react';
import ProviderNav from '@/components/layout/ProviderNav';
import { useAuth } from '@/contexts/AuthContext';

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();

  if (!user || user.role !== 'provider') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <ProviderNav user={user} />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">
          {children}
        </div>
      </main>
    </div>
  );
}