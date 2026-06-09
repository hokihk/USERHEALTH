import { Role } from '@/src/types.ts';

export const mockUsers = [
  { email: 'admin@userhealth.com', password: 'demo123', role: 'admin' as Role },
  { email: 'employee@userhealth.com', password: 'demo123', role: 'employee' as Role },
  { email: 'doctor@userhealth.com', password: 'demo123', role: 'doctor' as Role },
  { email: 'lab@userhealth.com', password: 'demo123', role: 'lab' as Role },
  { email: 'lawyer@userhealth.com', password: 'demo123', role: 'lawyer' as Role },
];
