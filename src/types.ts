export type Role = 'admin' | 'employee' | 'doctor' | 'lab' | 'lawyer';

export type Language = 'en' | 'ar';

export interface User {
  id: string;
  name: string;
  role: Role;
}
