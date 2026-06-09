import { api } from './api';

export const certificateService = {
  list:   ()           => api.get<any[]>('/certificates'),
  get:    (id: string) => api.get<any>(`/certificates/${id}`),
  revoke: (id: string) => api.put<any>(`/certificates/${id}/revoke`, {}),
};
