'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Euro, LogOut } from 'lucide-react';
import { User as UserType } from '@/types';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';

interface DashboardNavProps {
  user: UserType;
}

const DashboardNav: React.FC<DashboardNavProps> = ({ user }) => {
  const pathname = usePathname();
  const { logout } = useAuth();

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/dashboard',
      icon: '📊'
    },
    { 
      name: 'Serviços', 
      href: '/dashboard/services',
      icon: '💼'
    },
    ...(user.type === 'provider' 
      ? [{ 
          name: 'Criar Serviço', 
          href: '/dashboard/create-service',
          icon: '✨'
        }]
      : []),
    { 
      name: 'Histórico', 
      href: '/dashboard/transactions',
      icon: '📈'
    },
  ];

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center space-x-3 group">
              <div className="w-8 h-8 bg-gradient-to-r from-slate-900 to-slate-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors">
                Bulir
              </h1>
            </Link>
            
            <div className="flex items-center space-x-4">
              {/* User Info */}
              <div className="hidden md:flex items-center space-x-3 bg-gray-50 rounded-xl px-4 py-2">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {user.name}
                  </span>
                </div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="flex items-center space-x-2">
                  <Euro className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    €{user.balance.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Mobile User Info */}
              <div className="md:hidden flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-slate-900 to-slate-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-medium">
                    {user.name.charAt(0).toUpperCase()}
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

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto py-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 py-2.5 px-4 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-slate-900 text-white shadow-sm'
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

export default DashboardNav;