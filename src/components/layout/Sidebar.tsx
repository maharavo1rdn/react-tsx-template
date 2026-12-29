import { useMemo, useState } from "react";
import { appConfig } from "@config/app";
import { usePermissions } from "@context/PermissionContext";
import { useTheme } from "@context/ThemeContext";
import { filterNavigation } from "@lib/filterNavigation";
import {
  ChevronsUpDown,
  Moon,
  PanelLeft,
  Sun,
  User,
  X,
} from "lucide-react";
import { navigationSections } from "@config/navigation";
import { cn } from "@lib/utils";
import { SidebarItem } from "./SidebarItem";
import { SidebarNavSkeleton } from "./SidebarNavSkeleton";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/AuthContext";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleCollapsed: () => void;
  username?: string | undefined;
}

const ThemeIcon = ({ isDark }: { isDark: boolean }) => (
  <span className="relative flex h-5 w-5 items-center justify-center">
    <Sun
      size={19}
      aria-hidden="true"
      className={cn(
        "absolute inset-0 m-auto transition-all duration-500 ease-out",
        isDark
          ? "rotate-90 scale-0 opacity-0"
          : "rotate-0 scale-100 opacity-100"
      )}
    />
    <Moon
      size={19}
      aria-hidden="true"
      className={cn(
        "absolute inset-0 m-auto transition-all duration-500 ease-out",
        isDark
          ? "rotate-0 scale-100 opacity-100"
          : "-rotate-90 scale-0 opacity-0"
      )}
    />
  </span>
);

export const Sidebar = ({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onToggleCollapsed,
  username,
}: SidebarProps) => {
  const { menus, actions, loading } = usePermissions();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const visibleSections = useMemo(
    () => filterNavigation(navigationSections, menus, actions),
    [menus, actions]
  );
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
    } finally {
      setIsLoggingOut(false);
      setShowLogoutDialog(false);
    }
  };
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/20 dark:bg-black/70 backdrop-blur-[2px] transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onCloseMobile}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-dvh flex-col border-r border-slate-200/80 bg-sidebar font-sans text-slate-800 transition-all duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "w-16 lg:w-16" : "w-72 lg:w-72"
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center px-3.5 border-b border-slate-200/60",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          {collapsed ? (
            <button
              onClick={onToggleCollapsed}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-primary hover:bg-slate-200/60 transition-colors"
              aria-label="Déplier la sidebar"
            >
              <img
                src="/pamf-icon.png"
                alt=""
                className="w-7 h-7 object-contain"
              />
            </button>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center">
                  <img
                    src="/pamf-icon.png"
                    alt="PAMF"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  {appConfig.name}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={onCloseMobile}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/60 lg:hidden"
                  aria-label="Fermer la navigation"
                >
                  <X size={18} />
                </button>
                <button
                  onClick={onToggleCollapsed}
                  className="hidden h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/60 hover:text-slate-800 lg:inline-flex"
                  aria-label="Replier la sidebar"
                >
                  <PanelLeft size={18} />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Navigation Content */}
        <div className="no-scrollbar flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-5">
          <div className="h-px bg-slate-200/80 -mx-3" />

          {/* Menu Sections */}
          {loading ? (
            <SidebarNavSkeleton collapsed={collapsed} />
          ) : (
            <div className="flex flex-col gap-4">
              {visibleSections.map((section) => (
                <section key={section.id} className="min-w-0">
                  {!collapsed && section.label && (
                    <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {section.label}
                    </p>
                  )}
                  <div className="flex flex-col gap-1">
                    {section.items.map((item) => (
                      <SidebarItem
                        key={item.id}
                        item={item}
                        collapsed={collapsed}
                        onNavigate={onCloseMobile}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <div className="mt-auto h-px bg-slate-200/80 -mx-3" />

          {/* Bottom Preferences / Dark mode / Themes / Help */}
          <div className="flex flex-col gap-0.5">
            {collapsed ? (
              <>
                <button
                  onClick={toggleTheme}
                  aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
                  aria-pressed={isDark}
                  className={cn(
                    "flex h-10 w-full items-center justify-center rounded-xl transition-all duration-300 active:scale-95",
                    isDark
                      ? "bg-primary-soft text-primary"
                      : "text-slate-500 hover:bg-slate-200/50 hover:text-slate-900"
                  )}
                  title={isDark ? "Mode clair" : "Mode sombre"}
                >
                  <ThemeIcon isDark={isDark} />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={toggleTheme}
                  aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
                  aria-pressed={isDark}
                  className={cn(
                    "flex h-10 w-full items-center gap-3 rounded-xl px-3 py-2 transition-all duration-300 active:scale-[0.98]",
                    isDark
                      ? "bg-primary-soft text-primary"
                      : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                  )}
                >
                  <ThemeIcon isDark={isDark} />
                  <span className="text-[0.9375rem] font-medium">
                    {isDark ? "Mode clair" : "Mode sombre"}
                  </span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="border-t border-slate-200/80 p-3">
          {collapsed ? (
            <div className="flex justify-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                <User size={18} />
              </div>
            </div>

          ) : (
            <button
              type="button"
              onClick={() => setShowLogoutDialog(true)}
              className="flex w-full items-center justify-between rounded-xl p-2 text-left transition-colors hover:bg-slate-200/50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                  <User size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {username || "Utilisateur"}
                  </p>
                </div>
              </div>
              <ChevronsUpDown
                size={16}
                className="mr-1 shrink-0 text-slate-400"
              />
            </button>
          )}
        </div>
      </aside>
      {showLogoutDialog && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isLoggingOut) {
              setShowLogoutDialog(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <User size={23} />
            </div>

            <h2
              id="logout-title"
              className="text-lg font-semibold text-slate-900"
            >
              Voulez-vous vous déconnecter ?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Vous devrez vous reconnecter pour accéder à votre espace de travail.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isLoggingOut}
                onClick={() => setShowLogoutDialog(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                Annuler
              </button>

              <button
                type="button"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoggingOut ? "Déconnexion..." : "Se déconnecter"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
