import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistSession = (token, nextUser) => {
    if (token) localStorage.setItem('interviewai_token', token);
    setUser(nextUser);
  };

  const clearSession = () => {
    localStorage.removeItem('interviewai_token');
    setUser(null);
  };

  const hydrate = async () => {
    const token = localStorage.getItem('interviewai_token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await authApi.me();
      setUser(data.user);
    } catch {
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    hydrate();
  }, []);

  const login = async (payload) => {
    const { data } = await authApi.login(payload);
    persistSession(data.token, data.user);
    return data;
  };

  const register = async (payload) => {
    const { data } = await authApi.register(payload);
    persistSession(data.token, data.user);
    return data;
  };

  const googleLogin = async (credential) => {
    const { data } = await authApi.googleLogin({ credential });
    persistSession(data.token, data.user);
    return data;
  };

  const updateProfile = async (payload) => {
    const { data } = await authApi.updateProfile(payload);
    setUser(data.user);
    return data.user;
  };

  const value = useMemo(() => ({
    user,
    loading,
    login,
    register,
    googleLogin,
    updateProfile,
    logout: clearSession,
    refreshProfile: hydrate,
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
