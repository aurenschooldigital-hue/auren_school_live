import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import {
  ApiResponse,
  AuthResponse,
  LoginPayload,
  RegisterOwnerPayload,
  RegisterUserPayload,
  ResetPasswordPayload,
  User,
  VerifyOtpPayload,
} from "@/types/authTypes";

export const authService = {
  login: (payload: LoginPayload) =>
    apiClient<AuthResponse>(SummaryApi.login, {
      data: payload,
      skipAuthRedirect: true,
    }),

  registerOwner: (payload: RegisterOwnerPayload) =>
    apiClient<ApiResponse<User>>(SummaryApi.registerOwner, {
      data: payload,
      skipAuthRedirect: true,
    }),

  registerUser: (payload: RegisterUserPayload) =>
    apiClient<ApiResponse<User>>(SummaryApi.registerUser, {
      data: payload,
    }),

  forgotPassword: (email: string) =>
    apiClient<{ success: boolean; message: string; email?: string }>(
      SummaryApi.forgotPassword,
      {
        data: { email },
        skipAuthRedirect: true,
      }
    ),

  verifyOtp: (payload: VerifyOtpPayload) =>
    apiClient<ApiResponse<{ email: string; resetToken: string }>>(
      SummaryApi.verifyOtp,
      {
        data: payload,
        skipAuthRedirect: true,
      }
    ),

  resetPassword: (payload: ResetPasswordPayload) =>
    apiClient<ApiResponse>(SummaryApi.resetPassword, {
      data: payload,
      skipAuthRedirect: true,
    }),

  getProfile: () => apiClient<ApiResponse<User>>(SummaryApi.getProfile),
};