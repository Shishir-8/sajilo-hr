import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: any | null;
  email: string | null;
  role: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  hydrated: boolean;

  setHydrated: (val: boolean) => void;
  setEmail: (email: string) => void;
  setUser: (user: any) => void;
  setRole: (role: string) => void;
  setLoading: (loading: boolean) => void;
  setIsAuthenticated: (val: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      role: null,
      isAuthenticated: false,
      loading: false,
      email: null,
      hydrated: false,

      setUser: (user) => set({ user }),
      setHydrated: (val) => set({ hydrated: val }),
      setEmail: (email) => set({ email }),
      setRole: (role) => set({ role }),
      setLoading: (loading) => set({ loading }),
      setIsAuthenticated: (val) => set({ isAuthenticated: val }),
      clearAuth: () => set({ user: null, role: null, isAuthenticated: false }),
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);