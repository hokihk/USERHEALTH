import { api } from './api';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface LoginResponse {
  success: boolean;
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
}

export const authService = {
  async login(email: string, password: string): Promise<LoginResponse> {
    const res = await api.post<LoginResponse>('/auth/login', { email, password });
    localStorage.setItem('accessToken', (res as any).accessToken);
    localStorage.setItem('refreshToken', (res as any).refreshToken);
    return res;
  },

  async register(data: { name: string; email: string; password: string; role: string }): Promise<LoginResponse> {
    const res = await api.post<LoginResponse>('/auth/register', data);
    localStorage.setItem('accessToken', (res as any).accessToken);
    localStorage.setItem('refreshToken', (res as any).refreshToken);
    return res;
  },

  async logout(): Promise<void> {
    const refreshToken = localStorage.getItem('refreshToken');
    await api.post('/auth/logout', { refreshToken }).catch(() => {});
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  async me(): Promise<AuthUser> {
    const res = await api.get<{ user: AuthUser }>('/auth/me');
    return (res as any).user;
  },
};
