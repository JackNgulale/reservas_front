export interface User {
  id: string;
  fullName: string;
  nif: string;
  email: string;
  role: 'client' | 'provider';
  balance: string;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  isActive: boolean;
  provider: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
}

export interface Transaction {
  id: string;
  serviceId: number;
  clientId: string;
  providerId: string;
  amount: string;
  createdAt: string;
  service?: Service;
  client?: User;
  provider?: User;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface HireServiceResponse {
  message: string;
  transaction: Transaction;
  newBalance: string;
}

export interface ApiError {
  error: string;
  message?: string;
  statusCode?: number;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  isActive: boolean;
  provider: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
}


export interface Booking {
  id: number;
  serviceId: number;
  serviceName: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  date: string;
  time: string;
  duration: number; // em minutos
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingData {
  serviceId: number;
  serviceName: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  date: string;
  time: string;
  duration: number;
  notes?: string;
}
