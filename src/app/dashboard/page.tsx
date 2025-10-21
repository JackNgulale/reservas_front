'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { 
  TrendingUp, 
  Users, 
  Euro, 
  Briefcase,
  Plus,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    {
      name: 'Saldo Disponível',
      value: `${Number(user?.balance).toFixed(2)}`,
      description: 'Disponível para uso',
      icon: Euro,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      name: 'Tipo de Conta',
      value: user?.role === 'provider' ? 'Prestador' : 'Cliente',
      description: 'Sua função na plataforma',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      name: 'Atividade',
      value: 'Ativo',
      description: 'Status da conta',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
  ];

  const quickActions = [
    {
      title: 'Explorar Serviços',
      description: 'Encontre profissionais qualificados',
      href: '/dashboard/services',
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-500',
      visible: user?.role === 'client',
    },
    {
      title: 'Criar Serviço',
      description: 'Ofereça seus serviços',
      href: '/dashboard/create-service',
      icon: Plus,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-500',
      visible: user?.role === 'provider',
    },
    {
      title: 'Histórico',
      description: 'Ver todas as transações',
      href: '/dashboard/history',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-500',
      visible: true,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'success',
      message: 'Serviço "Design de Logo" contratado',
      time: '2 horas atrás',
      amount: '+kz150,00'
    },
    {
      id: 2,
      type: 'info',
      message: 'Novo serviço criado com sucesso',
      time: '1 dia atrás',
      amount: ''
    },
    {
      id: 3,
      type: 'success',
      message: 'Pagamento recebido de João Silva',
      time: '2 dias atrás',
      amount: '+kz300,00'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Olá, {user?.fullName} 👋
          </h1>
          <p className="text-gray-600 mt-2">
            {user?.role === 'provider' 
              ? 'Acompanhe seus serviços e crescimento.'
              : 'Descubra serviços incríveis para suas necessidades.'
            }
          </p>
        </div>
        <div className="mt-4 lg:mt-0">
          <div className="flex items-center space-x-2 text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span>Conta ativa</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            variants={itemVariants}
            whileHover={{ y: -2 }}
            className={`bg-white rounded-2xl border ${stat.borderColor} p-6 shadow-sm hover:shadow-md transition-all duration-200`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className={`text-2xl font-bold ${stat.color} mt-2`}>
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2"
        >
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Ações Rápidas
              </h2>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions
                .filter(action => action.visible)
                .map((action, index) => (
                  <motion.div
                    key={action.title}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      href={action.href}
                      className="block group"
                    >
                      <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all duration-200 group-hover:shadow-md">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-lg ${action.bgColor} bg-opacity-10`}>
                              <action.icon className={`w-6 h-6 ${action.color}`} />
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900 group-hover:text-gray-700">
                                {action.title}
                              </h3>
                              <p className="text-sm text-gray-600 mt-1">
                                {action.description}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Atividade Recente
              </h2>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 font-medium">
                      {activity.message}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">{activity.time}</p>
                      {activity.amount && (
                        <span className="text-xs font-medium text-emerald-600">
                          {activity.amount}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {recentActivities.length === 0 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 font-medium">Sem atividade recente</p>
                <p className="text-sm text-gray-400 mt-1">
                  Suas atividades aparecerão aqui
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-gray-200">
              <Link 
                href="/dashboard/transactions"
                className="flex items-center justify-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                Ver todo histórico
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Platform Overview */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-3">
              Crescendo Juntos 🚀
            </h3>
            <p className="text-slate-300 text-lg max-w-2xl">
              Junte-se a mais de 1.000 profissionais e clientes que já confiam na nossa plataforma para conectar talentos e oportunidades.
            </p>
          </div>
          <div className="mt-6 lg:mt-0">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold">1.2k</div>
                <div className="text-slate-400 text-sm">Serviços Ativos</div>
              </div>
              <div>
                <div className="text-3xl font-bold">856</div>
                <div className="text-slate-400 text-sm">Contratações</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tips Card */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">
              {user?.role === 'provider' 
                ? 'Dica do Dia para Prestadores' 
                : 'Dica do Dia para Clientes'
              }
            </h3>
            <p className="text-blue-100 text-sm">
              {user?.role === 'provider'
                ? 'Fotos de qualidade aumentam em 3x suas chances de ser contratado. Atualize seu portfólio!'
                : 'Leia as avaliações e verifique o portfólio antes de contratar um serviço.'
              }
            </p>
          </div>
          <div className="hidden sm:block">
            <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}