export const EmptyState = ({ message = "Aucune donnée disponible" }) => (
  <div className="mt-4 flex h-24 items-center justify-center rounded-md border border-dashed border-slate-200 text-xs text-slate-400">
    {message}
  </div>
);