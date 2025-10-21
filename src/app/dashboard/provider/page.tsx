'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { 
  Plus, 
  Briefcase, 
  Euro, 
  TrendingUp,
  Users,
  Star,
  Award,
  ArrowRight
} from 'lucide-react';

export default function ProviderDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      name: 'Receita Total',
      value: `€${(user?.balance || 0).toFixed(2)}`,
      description: 'Este mês',
      icon: Euro,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      name: 'Serviços Ativos',
      value: '8',
      description: 'Disponíveis',
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Clientes Atendidos',
      value: '24',
      description: 'Total',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      name: 'Avaliação',
      value: '4.9',
      description: 'Baseado em 18 reviews',
      icon: Star,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  const quickActions = [
    {
      title: 'Criar Serviço',
      description: 'Ofereça um novo serviço',
      href: '/dashboard/provider/create-service',
      icon: Plus,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-500',
    },
    {
      title: 'Meus Serviços',
      description: 'Gerencie seus serviços',
      href: '/dashboard/provider/services',
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-500',
    },
    {
      title: 'Financeiro',
      description: 'Relatórios e pagamentos',
      href: '/dashboard/provider/financial',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-500',
    },
  ];

  const recentJobs = [
    {
      id: 1,
      title: 'Design de Logo - Startup Tech',
      client: 'João Silva',
      status: 'em_andamento',
      price: 150,
      deadline: '2 dias',
      priority: 'alta'
    },
    {
      id: 2,
      title: 'Desenvolvimento App',
      client: 'Maria Santos',
      status: 'pendente',
      price: 1200,
      deadline: '7 dias',
      priority: 'media'
    },
    {
      id: 3,
      title: 'Consultoria UX',
      client: 'Carlos Oliveira',
      status: 'concluido',
      price: 300,
      deadline: 'Concluído',
      priority: 'baixa'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'em_andamento': return 'bg-blue-100 text-blue-800';
      case 'pendente': return 'bg-amber-100 text-amber-800';
      case 'concluido': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'alta': return 'bg-red-100 text-red-800';
      case 'media': return 'bg-amber-100 text-amber-800';
      case 'baixa': return 'bg-emerald-100 text-emerald-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
            Bem-vindo, {user?.name}! 🚀
          </h1>
          <p className="text-gray-600 mt-2">
            Gerencie seus serviços e cresça seu negócio
          </p>
        </div>
        <div className="mt-4 lg:mt-0">
          <div className="flex items-center space-x-2 text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Provedor Verificado</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            variants={itemVariants}
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all duration-200"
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
        {/* Quick Actions & Recent Jobs */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 space-y-6"
        >
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Gestão Rápida
              </h2>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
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

          {/* Recent Jobs */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Trabalhos Recentes
              </h2>
              <Link 
                href="/dashboard/provider/services"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Ver todos
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(job.priority)}`}>
                          {job.priority}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                          {job.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{job.title}</h3>
                        <p className="text-sm text-gray-600">Cliente: {job.client}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <p className="font-bold text-gray-900">€{job.price}</p>
                      <p className="text-sm text-gray-600">{job.deadline}</p>
                    </div>
                    <Button size="sm">
                      {job.status === 'concluido' ? 'Ver' : 'Gerenciar'}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          variants={itemVariants}
          className="space-y-6"
        >
          {/* Performance */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Desempenho
              </h2>
              <TrendingUp className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {[
                { metric: 'Taxa de Resposta', value: '95%', trend: '+5%' },
                { metric: 'Tempo Médio', value: '2.3h', trend: '-0.5h' },
                { metric: 'Satisfação', value: '98%', trend: '+2%' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <span className="text-sm font-medium text-gray-700">{item.metric}</span>
                  <div className="text-right">
                    <span className="font-bold text-gray-900">{item.value}</span>
                    <span className="text-xs text-emerald-600 ml-2">{item.trend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Card */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex items-center">
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">
                  💼 Dica Profissional
                </h3>
                <p className="text-purple-100 text-sm">
                  Responda rapidamente às solicitações para aumentar suas chances em 3x.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Visão Geral</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Serviços concluídos</span>
                <span className="font-medium text-gray-900">18</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Em andamento</span>
                <span className="font-medium text-gray-900">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Receita mensal</span>
                <span className="font-medium text-emerald-600">€1,250</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}