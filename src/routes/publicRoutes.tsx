import type { RouteObject } from "react-router-dom";
import Login from "@/features/auth/Login";

export const publicRoutes: RouteObject[] = [
    { path: "/login", element: <Login /> },
];
