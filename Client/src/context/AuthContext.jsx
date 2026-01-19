import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on app start
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await authAPI.dashboard();
        setUser(res.data.user); // Should include roles & permissions
      } catch (err) {
        console.warn('Auth check failed:', err.response?.data?.message || err.message);
        localStorage.removeItem('token');
        setUser(null);
        // Optional: toast.info('Session expired. Please log in again.');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    try {
      const res = await authAPI.login(credentials);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      toast.success('Welcome back!');
      return res.data;
    } catch (err) {
      throw err; // Let component handle error
    }
  };

  const register = async (data) => {
    try {
      const res = await authAPI.register(data);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      toast.success('Account created successfully!');
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
      toast.info('Logged out successfully');
    } catch (err) {
      console.warn('Logout failed', err);
    } finally {
      localStorage.removeItem('token');
      setUser(null);
    }
  };

  // Helper methods
  const hasRole = (role) => {
    return user?.roles?.includes(role) ?? false;
  };

  const hasPermission = (permission) => {
    return user?.permissions?.includes(permission) ?? false;
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,              // ← THIS WAS MISSING! Now exposed
        login,
        register,
        logout,
        loading,
        isAuthenticated,
        hasRole,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};