import { QUICK_TAGS, type FacetKey, type Filters } from "../types";
import { TagChip } from "./TagChip";

type Props = {
  filters: Filters;
  onToggle: (facet: FacetKey, value: string) => void;
}

export function QuickTags({ filters, onToggle }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-sap">
        Quick
      </span>
      {QUICK_TAGS.map((t) => (
        <TagChip
          key={t.value}
          label={t.value}
          active={filters[t.facet].includes(t.value)}
          onClick={() => onToggle(t.facet, t.value)}
        />
      ))}
    </div>
  );
}
