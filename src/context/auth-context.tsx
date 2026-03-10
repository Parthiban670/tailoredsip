
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '@/types';
import { getMockUser } from '@/lib/db-actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'tailoredsip-auth';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    try {
        const storedUser = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (error) {
        console.error('Failed to parse user from localStorage:', error);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
    } finally {
        setLoading(false);
    }
  }, []);

  const login = async (email: string) => {
    // This is a mock login. In a real app, you'd verify password and get a token.
    const mockUser = await getMockUser(email);
    if (mockUser) {
      setUser(mockUser);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mockUser));
      toast({ title: 'Login Successful', description: `Welcome back, ${mockUser.name}!` });
      router.push('/account');
    } else {
      toast({ title: 'Login Failed', description: 'No user found with that email.', variant: 'destructive' });
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    toast({ title: 'Logged Out', description: 'You have been successfully logged out.' });
    router.push('/');
  }, [router, toast]);

  const value = { user, loading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
