import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    authAPI.dashboard()
      .then(res => setUser(res.data.user)) // includes roles & permissions
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  } else {
    setLoading(false);
  }
}, []);


  // Already good — just ensure user has roles


  const login = async (credentials) => {
    const res = await authAPI.login(credentials);
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const register = async (data) => {
    const res = await authAPI.register(data);
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    await authAPI.logout();
    localStorage.removeItem('token');
    setUser(null);
  };

  const hasRole = (role) => user?.roles?.includes(role) || false;
const hasPermission = (perm) => user?.permissions?.includes(perm) || false;

return (
  <AuthContext.Provider value={{
    user,
    setUser,
    login,
    register,
    logout,
    loading,
    hasRole,
    hasPermission,
  }}>
    {children}
  </AuthContext.Provider>
);

  
};