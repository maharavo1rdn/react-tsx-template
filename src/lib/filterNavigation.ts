import type { NavigationSection, NavigationItem } from "@/types";

export function filterNavigation(
    sections: NavigationSection[],
    allowedActions: Set<string>,
    menuLabels: Map<string, string> = new Map(),
): NavigationSection[] {
    return sections
        .map((section) => ({
            ...section,
            items: section.items
                .map((item) => filterItem(item, allowedActions, menuLabels))
                .filter((item): item is NavigationItem => item !== null),
        }))
        .filter((section) => section.items.length > 0);
}

function filterItem(
    item: NavigationItem,
    allowedActions: Set<string>,
    menuLabels: Map<string, string>,
): NavigationItem | null {
    if (item.children) {
        const children = item.children
            .map((child) => filterItem(child, allowedActions, menuLabels))
            .filter((child): child is NavigationItem => child !== null);
        return children.length > 0 ? { ...item, children } : null;
    }

    // Navigation is permission driven: an item without an explicit backend
    // permission must stay hidden instead of becoming visible by default.
    if (!item.permissionId || !allowedActions.has(item.permissionId)) return null;

    const menuCode = item.permissionId.split(":", 1)[0] ?? "";
    const backendLabel = menuLabels.get(menuCode);
    return backendLabel ? { ...item, label: backendLabel } : item;
}
