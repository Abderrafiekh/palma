import { useMemo, useState } from "react";
import { ActiveBar } from "../components/ActiveBar";
import { FilterRail } from "../components/FilterRail";
import { FilterSheet } from "../components/FilterSheet";
import { ProductCard } from "../components/ProductCard";
import { QuickTags } from "../components/QuickTags";
import { products } from "../data/products";
import { applyFilters, facetCounts, hasFilters } from "../lib/catalog";
import { useCatalogParams } from "../lib/useCatalog";

export function Shop() {
  const { filters, sort, q, toggle, remove, clear, setSort, setQuery } = useCatalogParams();
  const [sheet, setSheet] = useState(false);

  const shown = useMemo(() => applyFilters(products, filters, q, sort), [filters, q, sort]);
  const counts = useMemo(() => facetCounts(products, filters, q), [filters, q]);
  const filtered = hasFilters(filters, q);

  return (
    <main>
      <section className="relative">
        <div className="relative h-[58vw] max-h-[560px] min-h-[280px] overflow-hidden bg-charcoal">
          <img
            src="/images/hero.png"
            alt="Olive foliage and clay in a Casablanca courtyard"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-4 pb-8 md:px-6 md:pb-12">
            <p className="chip mb-4 border-0 bg-plaster/90 text-ink">Casablanca · Maarif · Anfa</p>
            <h1 className="max-w-4xl font-display text-[12vw] font-extrabold leading-[0.9] tracking-tight text-plaster md:text-7xl lg:text-8xl">
              Plants and clay from Casablanca ateliers.
            </h1>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 py-5 md:px-6">
        <QuickTags filters={filters} onToggle={toggle} />
      </div>

      <ActiveBar
        filters={filters}
        q={q}
        sort={sort}
        shown={shown.length}
        total={products.length}
        onQuery={setQuery}
        onSort={setSort}
        onRemove={remove}
        onClear={clear}
        onOpenFilters={() => setSheet(true)}
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 md:px-6">
        <aside className="hidden lg:block">
          <div className="sticky top-36 max-h-[calc(100dvh-10rem)] overflow-y-auto pr-2">
            <FilterRail filters={filters} counts={counts} onToggle={toggle} />
          </div>
        </aside>

        <section>
          {shown.length === 0 ? (
            <div className="flex min-h-[420px] flex-col items-start justify-center border border-dashed border-ink/20 bg-sage/40 px-6 py-16">
              <p className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Nothing in this soil.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal">
                Those filters do not meet in the current catalogue. Drop them and the grid comes back — olives, pothos, Tamegroute green.
              </p>
              <button
                type="button"
                onClick={clear}
                className="mt-8 rounded-full bg-sap px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-plaster"
              >
                Clear all
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-10 lg:grid-cols-3 2xl:grid-cols-4">
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
          {!filtered && (
            <p className="mt-12 max-w-xl text-sm leading-relaxed text-charcoal/80">
              Palma is a merchandising-first shop: the filter rail is the homepage. Share a URL like{" "}
              <code className="text-xs text-sap">{"?kind=Plant&light=Low"}</code> and the grid stays in that cut.
            </p>
          )}
        </section>
      </div>

      <FilterSheet
        open={sheet}
        onClose={() => setSheet(false)}
        filters={filters}
        counts={counts}
        onToggle={toggle}
        onClear={clear}
      />
    </main>
  );
}
