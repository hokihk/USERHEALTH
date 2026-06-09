import { useEffect } from 'react';
import { useStore } from '../store';

export function useAuth() {
  const { logout } = useStore();

  useEffect(() => {
    const handler = () => logout();
    window.addEventListener('auth:logout', handler);
    return () => window.removeEventListener('auth:logout', handler);
  }, [logout]);
}
