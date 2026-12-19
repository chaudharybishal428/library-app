import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { loginRequest } from "../services/authService";
import type { User } from "../types/auth";

interface AuthState {
  token: string | null;
  user: User | null;
  expiresAt: number | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      expiresAt: null,

      login: async (email, password) => {
        const result = await loginRequest(email, password);
        set({
          token: result.token,
          user: result.user,
          expiresAt: result.expiresAt,
        });
      },

      logout: () => set({ token: null, user: null, expiresAt: null }),
    }),
    {
      name: "library-auth",
      // sessionStorage is cleared when the tab closes (see security notes below)
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

// A token only counts if it exists and has not expired
export const selectIsAuthenticated = (state: AuthState): boolean =>
  state.token !== null &&
  state.expiresAt !== null &&
  state.expiresAt > Date.now();