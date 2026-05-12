import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: any | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isNotificationOpen: boolean;
  setAuth: (user: any, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  toggleNotification: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isNotificationOpen: false,
      setAuth: (user, accessToken, refreshToken) => 
        set({ user, accessToken, refreshToken, isAuthenticated: true }),
      logout: () => set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false }),
      toggleNotification: () => set((state) => ({ isNotificationOpen: !state.isNotificationOpen })),
    }),
    {
      name: 'nearcart-auth',
    }
  )
);
