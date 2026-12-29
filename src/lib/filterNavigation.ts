import type { NavigationSection, NavigationItem } from "@/types";

export function filterNavigation(
    sections: NavigationSection[],
    allowedMenus: Set<string>,
    allowedActions: Set<string>
): NavigationSection[] {
    return sections
        .map((section) => ({
            ...section,
            items: section.items
                .map((item) => filterItem(item, allowedMenus, allowedActions))
                .filter((item): item is NavigationItem => item !== null),
        }))
        .filter((section) => section.items.length > 0);
}

function filterItem(
    item: NavigationItem,
    allowedMenus: Set<string>,
    allowedActions: Set<string>
): NavigationItem | null {
    if (item.children) {
        if (!allowedMenus.has(item.id)) {
            return null;
        }

        const children = item.children.filter((child) => allowedActions.has(child.id));
        return children.length > 0 ? { ...item, children } : null;
    }

    return allowedActions.has(item.permissionId ?? item.id) ? item : null;
}