import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import './globals.css';
import { ServiceProvider } from '@/contexts/ServiceContext';
import { BalanceProvider } from '@/contexts/BalanceContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Bulir - Plataforma de Serviços',
  description: 'Contrate e ofereça serviços na plataforma Bulir',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <AuthProvider>
          <ServiceProvider>
            <BalanceProvider>
              {children}
            </BalanceProvider>
          </ServiceProvider>
        </AuthProvider>
      </body>
    </html>
  );
}