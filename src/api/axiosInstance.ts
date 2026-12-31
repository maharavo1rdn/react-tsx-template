import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    withXSRFToken: true,
});

let accessToken: string | null = null;
let refreshing: Promise<void> | null = null;
let onSessionExpired: () => void = () => { };

export const setAccessToken = (token: string | null) => {
    accessToken = token;
};

export const setSessionExpiredHandler = (handler: () => void) => {
    onSessionExpired = handler;
};

export const refreshSession = (): Promise<void> => {
    const refresh = async () => {
        await api.get("/auth/csrf");
        const { data } = await api.post<{ accessToken: string }>("/auth/refresh");
        setAccessToken(data.accessToken);
    };
    refreshing ??= (navigator.locks
        ? navigator.locks.request("auth-refresh", refresh)
        : refresh())
        .then(() => undefined)
        .finally(() => {
            refreshing = null;
        });
    return refreshing;
};

api.interceptors.request.use((config) => {
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
});

type RetriableConfig = InternalAxiosRequestConfig & { retried?: boolean };

api.interceptors.response.use(undefined, async (error: AxiosError) => {
    const config = error.config as RetriableConfig | undefined;

    if (error.response?.status !== 401 || !config || config.retried || config.url?.startsWith("/auth/")) {
        throw error;
    }
    config.retried = true;
    try {
        await refreshSession();
    } catch (refreshError) {
        if (axios.isAxiosError(refreshError) && refreshError.response?.status === 401) {
            setAccessToken(null);
            onSessionExpired();
        }
        throw error;
    }
    return api(config);
});
