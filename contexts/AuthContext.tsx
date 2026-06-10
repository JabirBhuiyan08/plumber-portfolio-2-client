'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { AuthSession, UserRole } from '@/types';
import { authClient } from '@/lib/auth';


interface AuthContextType {
  user: AuthSession | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch current user session
  const refreshUser = async () => {
    try {
      const session = await authClient.getSession();
      if (session?.data?.session && session?.data?.user) {
        const userData = session.data.user as Record<string, unknown>;
        setUser({
          user: {
            id: userData.id as string,
            name: (userData.name as string) || '',
            email: userData.email as string,
            role: (userData.role as UserRole) || 'USER',
            phone: (userData.phone as string) || '',
            emailVerified: userData.emailVerified ? new Date(userData.emailVerified as string) : undefined,
            createdAt: userData.createdAt ? new Date(userData.createdAt as string) : undefined,
            image: (userData.image as string) || undefined,
          },
          session: {
            id: session.data.session.id,
            expiresAt: new Date(session.data.session.expiresAt),
            token: session.data.session.token,
            ipAddress: session.data.session.ipAddress || undefined, // Convert null to undefined
            userAgent: session.data.session.userAgent || undefined, // Convert null to undefined
          }
        });
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Session fetch error:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      await refreshUser();
    };
    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authClient.signIn.email({ email, password });
    if (response?.error) {
      throw new Error(response.error.message || 'Login failed');
    }
    await refreshUser();
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await authClient.signUp.email({
      email,
      password,
      name,
    });
    if (response?.error) {
      throw new Error(response.error.message || 'Registration failed');
    }
    await refreshUser();
  };

  const logout = async () => {
    await authClient.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Helper hooks
export function useRequireAuth(requiredRole?: UserRole) {
  const { user, loading } = useAuth();

  const isAuthorized = useMemo(() => {
    if (loading) return false;
    if (!user) return false;
    if (requiredRole && user.user.role !== requiredRole) {
      return false;
    }
    return true;
  }, [user, loading, requiredRole]);

  const isAuthenticated = useMemo(() => {
    return !loading && user !== null;
  }, [loading, user]);

  return { 
    user, 
    isAuthorized, 
    loading,
    isAuthenticated 
  };
}

// Additional helper for role-based access
export function useHasRole(allowedRoles: UserRole | UserRole[]) {
  const { user, loading } = useAuth();
  
  const hasRole = useMemo(() => {
    if (loading) return false;
    if (!user) return false;
    
    const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
    return roles.includes(user.user.role as UserRole);
  }, [user, loading, allowedRoles]);
  
  return { hasRole, loading };
}