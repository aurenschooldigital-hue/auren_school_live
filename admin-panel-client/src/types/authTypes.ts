export type UserRole = "owner" | "student" | "parent" | "faculty";

export interface User {
  _id: string;
  username: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginPayload {
  email: string; // Accepts email or username
  password: string;
}

export interface RegisterOwnerPayload {
  username: string;
  email: string;
  password: string;
}

export interface RegisterUserPayload {
  username: string;
  email: string;
  password: string;
  role: "student" | "parent" | "faculty";
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface ResetPasswordPayload {
  resetToken: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}