import { api } from './api';

export const examService = {
  list:   ()              => api.get<any[]>('/exams'),
  get:    (id: string)    => api.get<any>(`/exams/${id}`),
  create: (data: any)     => api.post<any>('/exams', data),
  decision: (id: string, data: { decision: string; notes?: string }) =>
    api.post<any>(`/exams/${id}/decision`, data),
};
