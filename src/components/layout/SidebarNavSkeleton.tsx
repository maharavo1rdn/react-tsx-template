import { cn } from "@/lib/utils";

interface SidebarNavSkeletonProps {
    collapsed: boolean;
}

const PulseBar = ({ collapsed }: { collapsed: boolean }) => (
    <div
        className={cn(
            "h-9 animate-pulse rounded-xl bg-slate-200/70",
            collapsed ? "w-9" : "w-full"
        )}
    />
);

export const SidebarNavSkeleton = ({ collapsed }: SidebarNavSkeletonProps) => {
    return (
        <div className="flex flex-col gap-4">
            {[0, 1].map((section) => (
                <div key={section} className="flex flex-col gap-2">
                    {!collapsed && (
                        <div className="mx-3 h-3 w-20 animate-pulse rounded bg-slate-200/70" />
                    )}
                    <div className="flex flex-col gap-1.5 px-0">
                        {[0, 1, 2].map((item) => (
                            <div
                                key={item}
                                className={cn("flex items-center", collapsed && "justify-center")}
                            >
                                <PulseBar collapsed={collapsed} />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};