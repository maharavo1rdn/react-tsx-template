import type { NavigationSection, NavigationItem } from "@/types";

export function filterNavigation(
    sections: NavigationSection[],
    allowedActions: Set<string>
): NavigationSection[] {
    return sections
        .map((section) => ({
            ...section,
            items: section.items
                .map((item) => filterItem(item, allowedActions))
                .filter((item): item is NavigationItem => item !== null),
        }))
        .filter((section) => section.items.length > 0);
}

function filterItem(item: NavigationItem, allowedActions: Set<string>): NavigationItem | null {
    if (item.children) {
        const children = item.children
            .map((child) => filterItem(child, allowedActions))
            .filter((child): child is NavigationItem => child !== null);
        return children.length > 0 ? { ...item, children } : null;
    }

    return !item.permissionId || allowedActions.has(item.permissionId) ? item : null;
}