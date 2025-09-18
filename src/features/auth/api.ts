import api from "@/lib/axios";
import type {
  AuthResponse,
  LoginCredentials,
  SignupData,
  ForgotPasswordData,
  ResetPasswordData,
  ChangePasswordData,
} from "@/types/auth";

export const login = async (
  credentials: LoginCredentials
): Promise<AuthResponse> => {
  // const response = await api.post('/auth/login', credentials);
  // return response.data;
  // Mock response for testing
  const mockAuthResponse: AuthResponse = {
    access_token: "mock_access_token_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
    refresh_token: "mock_refresh_token_dGhpc2lzbXlzdXBlcnNlY3JldA==",
    token_type: "Bearer",
    expires_in: 3600, // 1 hour
    user: {
      id: "u_12345",
      name: "Ali Hassan",
      email: "ali@gmail.com",
      role: "admin",
      tenant_id: "t_67890",
      is_email_verified: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  };

  return mockAuthResponse;
};

export const signup = async (data: SignupData): Promise<AuthResponse> => {
  const response = await api.post("/auth/signup", data);
  return response.data;
};

export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
};

export const refreshToken = async (
  refreshToken: string
): Promise<{ access_token: string; refresh_token: string }> => {
  const response = await api.post("/auth/token/refresh", {
    refresh_token: refreshToken,
  });
  return response.data;
};

export const forgotPassword = async (
  data: ForgotPasswordData
): Promise<void> => {
  await api.post("/auth/password/forgot", data);
};

export const resetPassword = async (data: ResetPasswordData): Promise<void> => {
  await api.post("/auth/password/reset", data);
};

export const changePassword = async (
  data: ChangePasswordData
): Promise<void> => {
  await api.put("/auth/password", data);
};

export const verifyEmail = async (token: string): Promise<void> => {
  await api.post("/auth/email/verify", { token });
};

export const resendVerification = async (): Promise<void> => {
  await api.post("/auth/email/send-verification");
};

export const getProfile = async (): Promise<any> => {
  const response = await api.get("/profile");
  return response.data;
};

export const updateProfile = async (data: any): Promise<any> => {
  const response = await api.put("/profile", data);
  return response.data;
};
