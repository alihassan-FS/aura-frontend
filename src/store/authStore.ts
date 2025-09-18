import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AuthState,
  User,
  LoginCredentials,
  SignupData,
} from "@/types/auth";

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setTokens: (token: string, refreshToken: string) => void;
  clearError: () => void;
  setError: (error: string | null) => void; // Add this
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, password: string) => Promise<void>;
}

export const authStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      tokenType: null,
      accessToken: null,
      expiresIn: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const { login } = await import("@/features/auth/api");
          const response = await login(credentials);

          set({
            user: response.user,
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
            tokenType: response.token_type, // optional, if you want to track it
            expiresIn: response.expires_in, // optional, if you want to track it
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || "Login failed";
          set({
            error: errorMessage,
            isLoading: false,
          });

          // Auto-clear error after 3 seconds
          setTimeout(() => {
            if (get().error === errorMessage) {
              set({ error: null });
            }
          }, 3000);
        }
      },

      signup: async (data) => {
        set({ isLoading: true, error: null });
        try {
          const { signup } = await import("@/features/auth/api");
          const response = await signup(data);

          set({
            user: response.user,
            token: response.access_token,
            refreshToken: response.refresh_token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || "Signup failed";
          set({
            error: errorMessage,
            isLoading: false,
          });

          // Auto-clear error after 3 seconds
          setTimeout(() => {
            if (get().error === errorMessage) {
              set({ error: null });
            }
          }, 3000);
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
          error: null,
        });
      },

      setUser: (user) => set({ user }),
      setTokens: (token, refreshToken) => set({ token, refreshToken }),
      clearError: () => set({ error: null }),
      setError: (error) => set({ error }), // Add this
      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });
        try {
          const { forgotPassword } = await import("@/features/auth/api");
          await forgotPassword({ email });
          set({ isLoading: false });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || "Failed to send reset email";
          set({
            error: errorMessage,
            isLoading: false,
          });
          
          // Auto-clear error after 3 seconds
          setTimeout(() => {
            if (get().error === errorMessage) {
              set({ error: null });
            }
          }, 3000);
          throw error;
        }
      },

      resetPassword: async (token, password) => {
        set({ isLoading: true, error: null });
        try {
          const { resetPassword } = await import("@/features/auth/api");
          await resetPassword({ token, password });
          set({ isLoading: false });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || "Password reset failed";
          set({
            error: errorMessage,
            isLoading: false,
          });
          
          // Auto-clear error after 3 seconds
          setTimeout(() => {
            if (get().error === errorMessage) {
              set({ error: null });
            }
          }, 3000);
          throw error;
        }
      },
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
