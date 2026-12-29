
import LoginService, { type User } from "@/services/authService";
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    checkAuth: () => Promise<void>;
    logout: () => Promise<void>;
    user: User | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);

    const checkAuth = async () => {
        try {
            const currentUser = await LoginService.checkAuth();

            console.log("Utilisateur récupéré :", currentUser);

            setUser(currentUser);
            setIsAuthenticated(currentUser !== null);
        } catch (error) {
            console.error("Erreur checkAuth :", error);
            setUser(null);
            setIsAuthenticated(false);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        try {
            await LoginService.logout();
        } finally {
            setIsAuthenticated(false);
            setUser(null);
        }
    };

    useEffect(() => {
        void checkAuth();
    }, []);

    useEffect(() => {
        console.log("Authentifié :", isAuthenticated);
        console.log("Utilisateur :", user);
    }, [isAuthenticated, user]);

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                isLoading,
                checkAuth,
                logout,
                user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth doit être utilisé à l'intérieur d'un <AuthProvider>"
        );
    }

    return context;
}