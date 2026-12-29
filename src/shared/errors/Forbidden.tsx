import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Forbidden() {
  useDocumentTitle("Accès refusé");

  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center space-y-3 text-center">
      <h1 className="text-3xl font-semibold text-slate-950 dark:text-slate-100">403</h1>
      <p className="text-slate-500 dark:text-slate-400">
        Vous n'avez pas les droits nécessaires pour accéder à cette page.
      </p>
    </div>
  );
}
