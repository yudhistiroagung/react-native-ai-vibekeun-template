import { create } from 'zustand';
import { AuthUser } from '../../../types/api.types';
import { asyncStorage } from '../../../lib/asyncStorage';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  setAuth: (user: AuthUser, accessToken: string, refreshToken: string) => Promise<void>;
  clearAuth: () => Promise<void>;
  initAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isInitializing: true,

  setAuth: async (user, accessToken, refreshToken) => {
    await asyncStorage.setToken(accessToken);
    await asyncStorage.setRefreshToken(refreshToken);
    set({ user, isAuthenticated: true });
  },

  clearAuth: async () => {
    await asyncStorage.clearToken();
    await asyncStorage.clearRefreshToken();
    set({ user: null, isAuthenticated: false });
  },

  initAuth: async () => {
    try {
      const token = await asyncStorage.getToken();
      if (token) {
        // Set a mock user if token is present
        set({
          user: { id: '1', email: 'user@example.com', name: 'John Doe' },
          isAuthenticated: true,
          isInitializing: false,
        });
      } else {
        set({ isAuthenticated: false, isInitializing: false });
      }
    } catch {
      set({ isAuthenticated: false, isInitializing: false });
    }
  },
}));
