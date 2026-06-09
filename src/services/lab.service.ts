import { api } from './api';

export const labService = {
  list:   ()           => api.get<any[]>('/lab-requests'),
  create: (data: any)  => api.post<any>('/lab-requests', data),
  uploadResult: (id: string, file: File, interpretation?: string) => {
    const form = new FormData();
    form.append('file', file);
    if (interpretation) form.append('interpretation', interpretation);
    return api.upload<any>(`/lab-requests/${id}/result`, form);
  },
  submitResult: (id: string, interpretation: string) => {
    const form = new FormData();
    form.append('interpretation', interpretation);
    return api.upload<any>(`/lab-requests/${id}/result`, form);
  },
  updateStatus: (id: string, status: string) =>
    api.put<any>(`/lab-requests/${id}/status`, { status }),
};
