'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Euro, LogOut, Briefcase, Plus, TrendingUp } from 'lucide-react';
import { User as UserType } from '@/types';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

interface ProviderNavProps {
  user: UserType;
}

const ProviderNav: React.FC<ProviderNavProps> = ({ user }) => {
  const pathname = usePathname();
  const { logout } = useAuth();

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/dashboard/provider',
      icon: '📊'
    },
    { 
      name: 'Meus Serviços', 
      href: '/dashboard/provider/services',
      icon: '💼'
    },
    { 
      name: 'Criar Serviço', 
      href: '/dashboard/provider/create-service',
      icon: '✨'
    },
    { 
      name: 'Financeiro', 
      href: '/dashboard/provider/transactions',
      icon: '💰'
    },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard/provider" className="flex items-center space-x-3 group">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Bulir</h1>
                <p className="text-xs text-gray-500">Provedor</p>
              </div>
            </Link>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3 bg-purple-50 rounded-xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <Euro className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-700">
                    €{user.balance.toFixed(2)}
                  </span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                icon={LogOut}
                className="text-gray-600 hover:text-gray-900"
              >
                <span className="hidden sm:inline">Sair</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 py-2.5 px-4 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-purple-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <span className="text-sm">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

export default ProviderNav;