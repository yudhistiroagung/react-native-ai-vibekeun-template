import { apiClient } from '../../../lib/axios';
import { ApiResponse, LoginResponse } from '../../../types/api.types';

export const authApi = {
  login: async (data: any): Promise<ApiResponse<LoginResponse>> => {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },
  register: async (data: any): Promise<ApiResponse<any>> => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },
  logout: async (): Promise<ApiResponse<any>> => {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  },
};
