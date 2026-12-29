import { useId } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@components/ui/Button";
import type { PagedResponse } from "@/types/api";

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

interface PaginationBarProps<T> {
  page: PagedResponse<T>;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export function PaginationBar<T>({
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: PaginationBarProps<T>) {
  const pageSizeId = useId();

  if (page.totalPages <= 0) return null;

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/50 px-5 py-4 sm:flex-row">
      <p className="text-xs text-slate-500">
        Affichage de{" "}
        <span className="font-medium text-slate-700">{page.pageNumber * page.pageSize + 1}</span> à{" "}
        <span className="font-medium text-slate-700">
          {Math.min((page.pageNumber + 1) * page.pageSize, page.totalElements)}
        </span>{" "}
        sur <span className="font-medium text-slate-700">{page.totalElements}</span> résultats
      </p>

      <div className="flex items-center gap-2">
        <label htmlFor={pageSizeId} className="text-xs text-slate-500">
          Lignes par page :
        </label>
        <select
          id={pageSizeId}
          className="h-8 rounded-md border border-slate-200 bg-surface px-2 text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
          {PAGE_SIZE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page.pageNumber === 0}
          onClick={() => onPageChange(page.pageNumber - 1)}
          className="bg-surface"
        >
          <ChevronLeft size={16} className="mr-1" /> Précédent
        </Button>
        <span className="px-2 text-xs font-medium text-slate-600">
          Page {page.pageNumber + 1} sur {page.totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page.last}
          onClick={() => onPageChange(page.pageNumber + 1)}
          className="bg-surface"
        >
          Suivant <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    </div>
  );
}
