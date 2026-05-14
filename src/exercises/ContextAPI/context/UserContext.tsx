"use client";
import { createContext, useState, useEffect, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  role: string;
}

interface UserContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('authenticatedUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error(e);
      localStorage.removeItem('authenticatedUser');
    }
  }, []);

  const login = (userData: User) => {
    setIsLoading(true);
    setError(null);
    
    setTimeout(() => {
      if (!userData.email || !userData.email.includes('@')) {
        setError('El email es obligatorio y debe contener @.');
        setIsLoading(false);
        return;
      }
      if (!userData.name) {
        setError('El nombre es obligatorio.');
        setIsLoading(false);
        return;
      }

      setUser(userData);
      localStorage.setItem('authenticatedUser', JSON.stringify(userData));
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authenticatedUser');
  };

  const isAuthenticated = !!user;

  return (
    <UserContext.Provider value={{ user, login, logout, isAuthenticated, isLoading, error }}>
      {children}
    </UserContext.Provider>
  );
}
