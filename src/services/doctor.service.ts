import { api } from './api';

export const doctorService = {
  list: () => api.get<any[]>('/doctors'),
};
