import { api } from './api';

export const employeeService = {
  list: ()           => api.get<any[]>('/employees'),
  get:  (id: string) => api.get<any>(`/employees/${id}`),
  create: (data: any) => api.post<any>('/employees', data),
  update: (id: string, data: any) => api.put<any>(`/employees/${id}`, data),
  delete: (id: string) => api.delete<void>(`/employees/${id}`),
};
