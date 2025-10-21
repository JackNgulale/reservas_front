import { Service, Transaction, User } from '@/types';

const API_BASE_URL = 'http://localhost:3001';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem('token');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Services
  async getServices() {
    return this.request('/services');
  }

  async getMyServices() {
    return this.request('/services/my-services');
  }

  async createService(serviceData: { title: string; description: string; price: number }) {
    return this.request('/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
  }

  async updateService(id: string, serviceData: { title?: string; description?: string; price?: number }) {
    return this.request(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(serviceData),
    });
  }

  async deleteService(id: string) {
    return this.request(`/services/${id}`, {
      method: 'DELETE',
    });
  }

  // Transactions
  async getTransactions() {
    return this.request('/transactions');
  }

  async hireService(serviceId: string) {
    return this.request('/services/hire', {
      method: 'POST',
      body: JSON.stringify({ serviceId }),
    });
  }

  // Users
  async getProfile() {
    return this.request('/users/profile');
  }

  async updateProfile(userData: Partial<User>) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }
}

export const apiService = new ApiService();