import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, totalPages, setPage, total }) {
  return (
    <div className="flex items-center justify-between border-t p-4">
      <p className="text-xs text-slate-500">
        Showing {total} students
      </p>

      <div className="flex items-center gap-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="rounded-lg border p-2 disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>

        <span className="text-sm font-bold">
          {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="rounded-lg border p-2 disabled:opacity-30"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}