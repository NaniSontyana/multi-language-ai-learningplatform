import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language } from '../i18n/translations';

export interface User {
  userId: number;
  username: string;
  email: string;
  fullName: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN';
  languagePreference: Language;
  studentId?: number;
  teacherId?: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  language: Language;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setLanguage: (lang: Language) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [language, setLanguageState] = useState<Language>('ENGLISH');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load from localStorage on startup
    const savedToken = localStorage.getItem('ap_token');
    const savedUser = localStorage.getItem('ap_user');
    const savedLang = localStorage.getItem('ap_language') as Language;

    if (savedToken && savedUser) {
      setToken(savedToken);
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setLanguageState(parsedUser.languagePreference || savedLang || 'ENGLISH');
    }

    if (savedLang) setLanguageState(savedLang);
    setIsLoading(false);
  }, []);

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    setLanguageState(newUser.languagePreference || 'ENGLISH');
    localStorage.setItem('ap_token', newToken);
    localStorage.setItem('ap_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('ap_token');
    localStorage.removeItem('ap_user');
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('ap_language', lang);
  };

  return (
    <AuthContext.Provider value={{
      user, token, language, isLoading, login, logout, setLanguage,
      isAuthenticated: !!token && !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
