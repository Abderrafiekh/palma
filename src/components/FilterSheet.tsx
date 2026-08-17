import type { FacetKey, Filters } from "../types";
import { FilterRail } from "./FilterRail";

type Props = {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  counts: Record<FacetKey, Record<string, number>>;
  onToggle: (facet: FacetKey, value: string) => void;
  onClear: () => void;
}

export function FilterSheet({ open, onClose, filters, counts, onToggle, onClear }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="absolute inset-0 flex flex-col bg-plaster">
        <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3">
          <p className="font-display text-lg font-semibold tracking-tight">Filter the atelier</p>
          <button type="button" onClick={onClose} className="text-[11px] uppercase tracking-[0.22em]">
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <FilterRail filters={filters} counts={counts} onToggle={onToggle} />
        </div>
        <div className="flex gap-2 border-t border-ink/10 px-4 py-3">
          <button type="button" onClick={onClear} className="flex-1 rounded-full border border-ink/20 py-2 text-[11px] uppercase tracking-[0.18em]">
            Clear all
          </button>
          <button type="button" onClick={onClose} className="flex-1 rounded-full bg-sap py-2 text-[11px] uppercase tracking-[0.18em] text-plaster">
            See results
          </button>
        </div>
      </div>
    </div>
  );
}
