import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { getPermissions } from "@/service/userService";
import { useAuth } from "@/features/auth/AuthContext";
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
    const { isAuthenticated, user } = useAuth();
    const userId = user?.id;
    const [loaded, setLoaded] = useState<{ userId: number; permissions: MenuPermission[] } | null>(null);
    const permissions = loaded?.userId === userId ? loaded?.permissions ?? null : null;
    const loading = isAuthenticated && permissions === null;

    useEffect(() => {
        if (!isAuthenticated || userId === undefined) return;
        let cancelled = false;

        getPermissions()
            .then((data) => {
                if (!cancelled) setLoaded({ userId, permissions: data });
            })
            .catch(() => {
                if (!cancelled) setLoaded({ userId, permissions: [] });
            });

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated, userId]);

    const { menus, actions } = useMemo(() => {
        const list = permissions ?? [];
        const menuSet = new Set(list.map((p) => p.menu));
        const actionSet = new Set(list.flatMap((p) => p.actions.map((a) => `${p.menu}:${a}`)));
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

// Context hooks are intentionally colocated with their provider.
// eslint-disable-next-line react-refresh/only-export-components
export const usePermissions = () => {
    const ctx = useContext(PermissionsContext);
    if (!ctx) throw new Error("usePermissions must be used within PermissionsProvider");
    return ctx;
};
