import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { api } from "@/api/axiosInstance";
import type { MenuPermission } from "@/types/permission";

interface PermissionsContextValue {
    menus: Set<string>;
    actions: Set<string>;
    loading: boolean;
    hasAction: (code: string) => boolean;
    hasAnyAction: (...codes: string[]) => boolean;
    hasMenu: (code: string) => boolean;
}

const PermissionsContext = createContext<PermissionsContextValue | null>(null);

export const PermissionsProvider = ({ children }: { children: ReactNode }) => {
    const [permissions, setPermissions] = useState<MenuPermission[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        setLoading(true);

        api.get<MenuPermission[]>("/menus/user/me")
            .then((res) => {
                if (!cancelled) {
                    setPermissions(res.data ?? []);
                }
            })
            .catch((error) => {
                if (!cancelled) {
                    console.error("Erreur lors du chargement des permissions :", error);
                    setPermissions([]);
                }
            })
            .finally(() => {
                if (!cancelled) {
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

    const { menus, actions } = useMemo(() => {
        const menuSet = new Set(permissions.map((p) => p.menu));
        const actionSet = new Set(permissions.flatMap((p) => p.actions));
        return { menus: menuSet, actions: actionSet };
    }, [permissions]);

    const hasAction = useCallback((code: string) => actions.has(code), [actions]);

    const hasAnyAction = useCallback(
        (...codes: string[]) => codes.some((code) => actions.has(code)),
        [actions]
    );

    const hasMenu = useCallback((code: string) => menus.has(code), [menus]);

    const value = useMemo<PermissionsContextValue>(
        () => ({ menus, actions, loading, hasAction, hasAnyAction, hasMenu }),
        [menus, actions, loading, hasAction, hasAnyAction, hasMenu]
    );

    return (
        <PermissionsContext.Provider value={value}>
            {children}
        </PermissionsContext.Provider>
    );
};

export const usePermissions = () => {
    const ctx = useContext(PermissionsContext);
    if (!ctx) throw new Error("usePermissions must be used within PermissionsProvider");
    return ctx;
};
