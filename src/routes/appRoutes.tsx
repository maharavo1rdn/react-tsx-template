import { Outlet, type RouteObject } from "react-router-dom";
import { AppLayout } from "@components/layout/AppLayout";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { publicRoutes } from "@/routes/publicRoutes";
import NotFound from "@/shared/errors/NotFound";
import { PermissionsProvider } from "@/context/PermissionContext";

export const appRoutes: RouteObject[] = [
  ...publicRoutes,

  {
    path: "/",
    element: (
      <ProtectedRoute>
        <PermissionsProvider>
          <AppLayout>
            <Outlet />
          </AppLayout>
        </PermissionsProvider>
      </ProtectedRoute>
    ),
    children: [],
  },
  { path: "*", element: <NotFound /> },
];