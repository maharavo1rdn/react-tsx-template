import { api } from "@/api/axiosInstance";
import type { ApiResponse } from "@/types";

export interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginCredentialsOtp {
  username: string;
  email: string;
  code: string;
  rememberMe?: boolean;
}
export interface User {
  id: number;
  idPortal: number;
  actionsCodes: string[];
  username: string;
}
export interface LoginResponse {
  accessToken: string;
  code: number;
  user: {
    id: number;
    username: string;
    name: string;
    role: string;
    department: string;
    groups: string[];
  };
}
export interface LoginOtpResponse {
  message: string;
}
export class ApiError extends Error {
  public status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
class AuthService {
  // private readonly baseUrl = 
  async verifyOtp(payload: LoginCredentialsOtp): Promise<LoginResponse> {
    const response = await api.post<ApiResponse<LoginResponse>>(
      `/auth/otp/verify`,
      payload
    );

    if (!response.data) {
      throw new ApiError(
        response.status,
        "Une erreur est survenue lors de la vérification du code OTP"
      );
    }

    if (response.data.code === 401) {
      throw new ApiError(
        401,
        "Code incorrect"
      );
    }

    return response.data.data as LoginResponse;
  }
  async login(credentials: LoginCredentials): Promise<LoginOtpResponse> {
    console.log("LoginService.login called with credentials:", credentials);
    const response = await api.post<ApiResponse<LoginOtpResponse>>(
      `/auth/login`,
      credentials
    );

    if (!response.data) {
      throw new ApiError(
        response.status,
        "Une erreur est survenue lors de la connexion"
      );
    }

    if (response.data.code === 401) {
      throw new ApiError(
        401,
        "Identifiants incorrects"
      );
    }

    if (response.data.code === 403) {
      throw new ApiError(
        403,
        "Votre compte est authentifié mais vous n'êtes pas autorisé à accéder à mKajyHub."
      );
    }

    return response.data.data as LoginOtpResponse;
  }
  async checkAuth(): Promise<User> {
    const response = await api.get<ApiResponse<User>>(`/auth/me`);
    return response.data.data as User;
  }
  async logout(): Promise<void> {
    await api.post(`/auth/logout`);
  }
}
export default new AuthService();
