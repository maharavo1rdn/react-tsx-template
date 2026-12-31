import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { usePermissions } from "@/context/PermissionContext";

interface PermissionRouteProps {
  permission: string;
  children: ReactNode;
}

/** Client side visibility guard; the API must still enforce the same permission. */
export function PermissionRoute({ permission, children }: PermissionRouteProps) {
  const { loading, hasAction } = usePermissions();

  if (loading) {
    return <div className="flex min-h-48 items-center justify-center" role="status">Chargement des autorisations…</div>;
  }

  return hasAction(permission) ? <>{children}</> : <Navigate to="/403" replace />;
}
