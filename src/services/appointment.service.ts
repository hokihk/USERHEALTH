import { api } from './api';

export const appointmentService = {
  list:   ()              => api.get<any[]>('/appointments'),
  create: (data: any)     => api.post<any>('/appointments', data),
  update: (id: string, data: any) => api.put<any>(`/appointments/${id}`, data),
  delete: (id: string)    => api.delete<void>(`/appointments/${id}`),
};
