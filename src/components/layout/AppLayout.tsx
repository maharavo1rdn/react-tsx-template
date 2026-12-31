import { useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { navigationSections, supportNavigation } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Sidebar } from "./Sidebar";
import { useAuth } from "@/features/auth/AuthContext";
import { useRouteTitle } from "@/hooks/useDocumentTitle";
import type { NavigationItem } from "@/types";
import { appConfig } from "@/config/app";

const navigationItems: NavigationItem[] = [...navigationSections, supportNavigation]
    .flatMap((section) => section.items)
    .flatMap((item) => [item, ...(item.children ?? [])])
    .filter((item) => Boolean(item.path));

export const AppLayout = ({ children }: { children: ReactNode }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const location = useLocation();

    const currentPage = useMemo(() => {
        const exact = navigationItems.find((item) => item.path === location.pathname);
        if (exact) return exact.label;

        const parent = navigationItems
            .filter((item) => item.path && location.pathname.startsWith(`${item.path}/`))
            .sort((a, b) => (b.path?.length ?? 0) - (a.path?.length ?? 0))[0];

        return parent?.label ?? "Espace de travail";
    }, [location.pathname]);

    useRouteTitle(currentPage);

    const { user } = useAuth();
    return (
        <div className="min-h-dvh bg-background text-slate-700">
            <Sidebar
                collapsed={sidebarCollapsed}
                mobileOpen={mobileSidebarOpen}
                onCloseMobile={() => setMobileSidebarOpen(false)}
                onToggleCollapsed={() => setSidebarCollapsed((current) => !current)}
                username={[user?.firstName, user?.lastName].filter(Boolean).join(" ")}
            />

            <div
                className={cn(
                    "min-h-dvh transition-[padding] duration-300 lg:pl-72",
                    sidebarCollapsed && "lg:pl-16"
                )}
            >
                <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200/70 bg-background/90 px-4 backdrop-blur sm:px-6 lg:px-8">
                    <button
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-surface text-slate-600 shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/25 lg:hidden"
                        onClick={() => setMobileSidebarOpen(true)}
                        aria-label="Ouvrir la navigation"
                    >
                        <Menu size={18} />
                    </button>
                    <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-slate-500">{appConfig.name}</p>
                        <h1 className="truncate text-lg font-semibold text-slate-950 sm:text-xl">{currentPage}</h1>
                    </div>
                </header>

                <main className="px-4 pb-8 sm:px-6 lg:px-8">
                    <div className="mx-auto w-full max-w-7xl py-5">
                        {children}
                    </div>
                </main>
            </div>

        </div>
    );
};
