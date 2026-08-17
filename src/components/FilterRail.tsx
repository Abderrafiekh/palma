import { FACET_LABELS, FACET_ORDER, FACETS, type FacetKey, type Filters } from "../types";
import { TagChip } from "./TagChip";

type Props = {
  filters: Filters;
  counts: Record<FacetKey, Record<string, number>>;
  onToggle: (facet: FacetKey, value: string) => void;
}

export function FilterRail({ filters, counts, onToggle }: Props) {
  return (
    <div className="space-y-7">
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-sap">
        Facets
      </p>
      {FACET_ORDER.map((facet) => (
        <section key={facet}>
          <h3 className="mb-2 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ink">
            {FACET_LABELS[facet]}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {FACETS[facet].map((option) => {
              const active = filters[facet].includes(option);
              const count = counts[facet][option] ?? 0;
              return (
                <TagChip
                  key={option}
                  label={option}
                  active={active}
                  count={count}
                  dimmed={count === 0}
                  onClick={() => onToggle(facet, option)}
                />
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
