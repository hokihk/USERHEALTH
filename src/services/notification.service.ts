import { api } from './api';

export const notificationService = {
  list:    ()              => api.get<any[]>('/notifications'),
  markRead: (id: string)  => api.put<any>(`/notifications/${id}/read`, {}),
  markAllRead: ()         => api.put<any>('/notifications/read-all', {}),
};
