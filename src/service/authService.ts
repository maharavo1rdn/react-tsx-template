import { isAxiosError } from "axios";
import { api, setAccessToken } from "@/api/axiosInstance";
import type { ProblemDetail } from "@/types";
import type { CurrentUser } from "@/types/auth";

export interface LoginCredentials {
  email: string;
  password: string;
}

export class ApiError extends Error {
  public status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const toApiError = (error: unknown, fallback: string): ApiError => {
  if (isAxiosError<ProblemDetail>(error) && error.response) {
    return new ApiError(error.response.status, error.response.data?.detail ?? fallback);
  }
  return new ApiError(0, "Serveur injoignable");
};

class AuthService {
  async login(credentials: LoginCredentials): Promise<void> {
    try {
      const { data } = await api.post<{ accessToken: string }>("/auth/login", credentials);
      setAccessToken(data.accessToken);
    } catch (error) {
      throw toApiError(error, "Une erreur est survenue lors de la connexion");
    }
  }

  async checkAuth(): Promise<CurrentUser> {
    const { data } = await api.get<CurrentUser>("/users/me");
    return data;
  }

  async logout(): Promise<void> {
    try {
      await api.get("/auth/csrf");
      await api.post("/auth/logout");
    } finally {
      setAccessToken(null);
    }
  }
}

export default new AuthService();
