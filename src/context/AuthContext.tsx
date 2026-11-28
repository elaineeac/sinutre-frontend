import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { api, clearToken } from '@/lib/api';
import type { User } from '@/types/user';

interface AuthContextData {
  user: User | null;
  loading: boolean;
  refreshUser: () => Promise<void>;
  logout: () => void;
}

const AuthContext =
  createContext<AuthContextData>(
    {} as AuthContextData,
  );

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  async function refreshUser() {
    try {
      const response = await api.get(
        '/auth/me',
      );

      setUser(response.data);
    } catch {
      setUser(null);
    }
  }

  // Encerra a sessão: apaga o token e volta para a tela de login.
  // O reload completo zera qualquer estado em memória da sessão anterior.
  function logout() {
    clearToken();
    setUser(null);
    window.location.assign('/login');
  }

  useEffect(() => {
    refreshUser().finally(() =>
      setLoading(false),
    );
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        refreshUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}