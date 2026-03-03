import { useState, useCallback } from 'react';
import type { Admin } from '@/types';

const ADMINS: Admin[] = [
  { username: 'Ernesto', password: 'ERF*010701' },
  { username: 'Gladys', password: 'GFS*010203' },
];

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback((username: string, password: string): boolean => {
    const admin = ADMINS.find(
      a => a.username === username && a.password === password
    );

    if (admin) {
      setIsAuthenticated(true);
      setCurrentUser(username);
      setError(null);
      return true;
    } else {
      setError('Usuario o contraseña incorrectos');
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setError(null);
  }, []);

  return {
    isAuthenticated,
    currentUser,
    error,
    login,
    logout,
  };
}
