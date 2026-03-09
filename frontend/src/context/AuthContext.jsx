import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('nds_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const adminLogin = async (phone, password) => {
    try {
      const { data } = await api.post('/auth/admin/login', { phone, password });
      setUser(data);
      localStorage.setItem('nds_user', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  const requestOtp = async (phone) => {
    try {
      const { data } = await api.post('/auth/student/request-otp', { phone });
      return { success: true, data };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to request OTP' };
    }
  };

  const verifyOtp = async (phone, otp) => {
    try {
      const { data } = await api.post('/auth/student/verify-otp', { phone, otp });
      setUser(data);
      localStorage.setItem('nds_user', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Invalid OTP' };
    }
  };

  const fetchUserData = async () => {
    try {
      if (user?._id) {
        const { data } = await api.get('/auth/me');
        // Merge the new DB state with the existing token so we don't lose auth
        const updatedUser = { ...user, ...data };
        setUser(updatedUser);
        localStorage.setItem('nds_user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Failed to fetch user data', error);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nds_user');
  };

  return (
    <AuthContext.Provider value={{ user, adminLogin, requestOtp, verifyOtp, logout, fetchUserData, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
