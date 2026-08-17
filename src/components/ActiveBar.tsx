import { SORTS, type FacetKey, type Filters, type SortId } from "../types";
import { activeChips } from "../lib/catalog";
import { TagChip } from "./TagChip";

type Props = {
  filters: Filters;
  q: string;
  sort: SortId;
  shown: number;
  total: number;
  onQuery: (v: string) => void;
  onSort: (v: SortId) => void;
  onRemove: (facet: FacetKey, value: string) => void;
  onClear: () => void;
  onOpenFilters: () => void;
}

export function ActiveBar({
  filters, q, sort, shown, total, onQuery, onSort, onRemove, onClear, onOpenFilters,
}: Props) {
  const chips = activeChips(filters);

  return (
    <div className="sticky top-14 z-30 border-b border-ink/10 bg-plaster/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3 md:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenFilters}
            className="chip border-ink bg-ink text-plaster lg:hidden"
          >
            Filters
          </button>
          <label className="relative min-w-[12rem] flex-1">
            <span className="sr-only">Search</span>
            <input
              type="search"
              value={q}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search names and tags"
              className="w-full rounded-full border border-ink/15 bg-transparent px-3 py-1.5 text-sm outline-none placeholder:text-ink/35 focus:border-sap"
            />
          </label>
          <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/70">
            <span className="tabular-nums text-ink">{shown}</span> of {total}
          </p>
          <label className="ml-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-charcoal/70">
            Sort
            <select
              value={sort}
              onChange={(e) => onSort(e.target.value as SortId)}
              className="rounded-full border border-ink/15 bg-transparent px-2 py-1 text-xs uppercase tracking-[0.12em] text-ink outline-none focus:border-sap"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {(chips.length > 0 || q) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {q && (
              <TagChip label={q} active dismiss onClick={() => onQuery("")} />
            )}
            {chips.map((c) => (
              <TagChip
                key={c.facet + c.value}
                label={c.value}
                active
                dismiss
                onClick={() => onRemove(c.facet, c.value)}
              />
            ))}
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] uppercase tracking-[0.18em] text-clay hover:text-ink"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
