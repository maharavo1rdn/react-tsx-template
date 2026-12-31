import { Outlet, type RouteObject } from "react-router-dom";
import { AppLayout } from "@components/layout/AppLayout";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { publicRoutes } from "@/routes/publicRoutes";
import NotFound from "@/shared/errors/NotFound";
import { PermissionsProvider } from "@/context/PermissionContext";
import Forbidden from "@/shared/errors/Forbidden";

export const appRoutes: RouteObject[] = [
  ...publicRoutes,
  { path: "/403", element: <Forbidden /> },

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
