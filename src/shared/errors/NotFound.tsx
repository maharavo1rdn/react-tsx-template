import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page introuvable");

  return (
    <div className="flex min-h-[55vh] flex-col items-center justify-center space-y-3 text-center">
      <h1 className="text-3xl font-semibold text-slate-950">404</h1>
      <p className="text-slate-500">Cette page n'existe pas.</p>
    </div>
  );
}
