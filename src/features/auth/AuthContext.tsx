import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import authService from "@/service/authService";
import { refreshSession, setAccessToken, setSessionExpiredHandler } from "@/api/axiosInstance";
import type { CurrentUser } from "@/types/auth";

interface AuthContextValue {
    user: CurrentUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<CurrentUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setSessionExpiredHandler(() => setUser(null));

        refreshSession()
            .then(() => authService.checkAuth())
            .then(setUser)
            .catch(() => setUser(null))
            .finally(() => setIsLoading(false));
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        try {
            await authService.login({ email, password });
            setUser(await authService.checkAuth());
        } catch (error) {
            setAccessToken(null);
            setUser(null);
            throw error;
        }
    }, []);

    const logout = useCallback(async () => {
        try {
            await authService.logout();
        } finally {
            setUser(null);
        }
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({ user, isAuthenticated: user !== null, isLoading, login, logout }),
        [user, isLoading, login, logout]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Context hooks are intentionally colocated with their provider.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};
