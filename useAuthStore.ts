import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import api from '../lib/axios';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  departmentId?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (credentials: any) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => Promise<void>;
  fetchProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.post('/auth/login', credentials);
          set({ user: res.data, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
          set({ error: error.response?.data?.message || 'Login failed', isLoading: false });
          throw error;
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.post('/auth/register', userData);
          set({ user: res.data, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
          set({ error: error.response?.data?.message || 'Registration failed', isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await api.post('/auth/logout');
          set({ user: null, isAuthenticated: false, error: null });
        } catch (error) {
          console.error('Logout failed', error);
        }
      },

      fetchProfile: async () => {
        try {
          const res = await api.get('/auth/profile');
          set({ user: res.data, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      },
    }),
    { name: 'auth-store' }
  )
);
