import axios from 'axios';
import { Service } from '@/types';
import api from '../apiLib';


class ServiceService {
  
  async getServices(): Promise<Service[]> {
    const response = await api.get(`/services`);
    return response.data;
  }

 
}

export const serviceService = new ServiceService();