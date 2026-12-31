import { api } from "@/api/axiosInstance";
import type { MenuPermission } from "@/types/permission";

export const getPermissions = async () =>
    (await api.get<MenuPermission[]>("/users/me/permissions")).data;
