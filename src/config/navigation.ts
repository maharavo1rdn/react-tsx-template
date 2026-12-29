import {
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Settings,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import type { NavigationItem, NavigationSection } from "@/types";

export const navigationSections: NavigationSection[] = [
  {
    id: "main",
    label: "Pilotage",
    items: [
      {
        id: "dashboard",
        label: "Tableau de bord",
        icon: LayoutDashboard,
        path: "/dashboard",
      },
      {
        id: "customers",
        label: "Clients",
        icon: Users,
        children: [
          {
            id: "customer-list",
            label: "Liste des clients",
            path: "/customers",
            icon: ListChecks,
          },
          {
            id: "customer-create",
            label: "Nouveau client",
            path: "/customers/create",
            icon: UserPlus,
          },
        ],
      },
    ],
  },
  {
    id: "system",
    label: "Administration",
    items: [
      {
        id: "security",
        label: "Sécurité",
        icon: ShieldCheck,
        path: "/security",
        disabled: true,
      },
      {
        id: "settings",
        label: "Paramètres",
        icon: Settings,
        path: "/settings",
      },
    ],
  },
];

export const supportNavigation: NavigationSection = {
  id: "support",
  items: [
    {
      id: "help",
      label: "Support",
      icon: LifeBuoy,
      path: "/support",
    },
  ],
};

export function findActiveNavigationPath(
  pathname: string,
  sections: NavigationSection[] = [...navigationSections, supportNavigation],
): string | undefined {
  const entries: Array<{ id: string; path: string }> = [];
  const collect = (items: NavigationItem[]): void => {
    for (const item of items) {
      if (item.path) entries.push({ id: item.id, path: item.path });
      if (item.children?.length) collect(item.children);
    }
  };
  sections.forEach((section) => collect(section.items));

  let best: { id: string; path: string } | undefined;
  for (const entry of entries) {
    const matched = pathname === entry.path || pathname.startsWith(`${entry.path}/`);
    if (matched && (best === undefined || entry.path.length > best.path.length)) {
      best = entry;
    }
  }
  return best?.path;
}
