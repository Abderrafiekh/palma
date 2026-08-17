import { FACETS, FACET_ORDER, SORTS, type FacetKey, type Filters, type Product, type SortId } from "../types";

export function emptyFilters(): Filters {
  return {
    kind: [],
    light: [],
    water: [],
    size: [],
    pet: [],
    origin: [],
    material: [],
    stock: [],
    extras: [],
  };
}

export function productTags(p: Product): { facet: FacetKey; value: string }[] {
  const tags: { facet: FacetKey; value: string }[] = [
    { facet: "kind", value: p.kind },
    { facet: "size", value: p.size },
    { facet: "origin", value: p.origin },
    { facet: "material", value: p.material },
    { facet: "stock", value: p.stock },
  ];
  if (p.light) tags.push({ facet: "light", value: p.light });
  if (p.water) tags.push({ facet: "water", value: p.water });
  if (p.pet) tags.push({ facet: "pet", value: p.pet });
  for (const extra of p.extras) tags.push({ facet: "extras", value: extra });
  return tags;
}

export function valuesFor(p: Product, key: FacetKey): string[] {
  return productTags(p).filter((t) => t.facet === key).map((t) => t.value);
}

export function parseFilters(params: URLSearchParams): Filters {
  const filters = emptyFilters();
  for (const key of FACET_ORDER) {
    const raw = params.getAll(key).flatMap((v) => v.split(",")).map((v) => v.trim()).filter(Boolean);
    const allowed = FACETS[key] as readonly string[];
    filters[key] = raw.filter((v) => allowed.includes(v));
  }
  return filters;
}

export function parseSort(params: URLSearchParams): SortId {
  const s = params.get("sort") ?? "featured";
  return SORTS.some((x) => x.id === s) ? (s as SortId) : "featured";
}

export function parseQuery(params: URLSearchParams): string {
  return params.get("q") ?? "";
}

export function filtersToParams(filters: Filters, sort: SortId, q: string): URLSearchParams {
  const next = new URLSearchParams();
  for (const key of FACET_ORDER) {
    for (const v of filters[key]) next.append(key, v);
  }
  if (sort !== "featured") next.set("sort", sort);
  if (q.trim()) next.set("q", q.trim());
  return next;
}

export function activeChips(filters: Filters): { facet: FacetKey; value: string }[] {
  return FACET_ORDER.flatMap((facet) => filters[facet].map((value) => ({ facet, value })));
}

export function hasFilters(filters: Filters, q: string): boolean {
  return q.trim().length > 0 || FACET_ORDER.some((k) => filters[k].length > 0);
}

function matchesSearch(p: Product, q: string): boolean {
  if (!q.trim()) return true;
  const blob = [p.name, p.blurb, p.slug, p.id, ...productTags(p).map((t) => t.value)].join(" ").toLowerCase();
  return q.toLowerCase().split(/\s+/).every((word) => blob.includes(word));
}

function matchesFilters(p: Product, filters: Filters, skip?: FacetKey): boolean {
  for (const key of FACET_ORDER) {
    if (key === skip) continue;
    const selected = filters[key];
    if (selected.length === 0) continue;
    const values = valuesFor(p, key);
    if (!selected.some((s) => values.includes(s))) return false;
  }
  return true;
}

export function applyFilters(products: Product[], filters: Filters, q: string, sort: SortId): Product[] {
  const waterRank: Record<string, number> = { Rare: 0, Weekly: 1, Thirsty: 2 };
  const list = products.filter((p) => matchesSearch(p, q) && matchesFilters(p, filters));
  const sorted = [...list];
  sorted.sort((a, b) => {
    switch (sort) {
      case "newest":
        return b.createdAt.localeCompare(a.createdAt);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name":
        return a.name.localeCompare(b.name);
      case "care": {
        const ar = waterRank[a.water ?? ""] ?? 9;
        const br = waterRank[b.water ?? ""] ?? 9;
        return ar - br || a.name.localeCompare(b.name);
      }
      case "pet": {
        const ap = a.pet === "Pet-safe" ? 0 : 1;
        const bp = b.pet === "Pet-safe" ? 0 : 1;
        return ap - bp || a.name.localeCompare(b.name);
      }
      default: {
        const af = a.featured ? 0 : 1;
        const bf = b.featured ? 0 : 1;
        return af - bf || a.name.localeCompare(b.name);
      }
    }
  });
  return sorted;
}

export function facetCounts(products: Product[], filters: Filters, q: string): Record<FacetKey, Record<string, number>> {
  const counts = {} as Record<FacetKey, Record<string, number>>;
  for (const key of FACET_ORDER) {
    counts[key] = {};
    for (const option of FACETS[key]) {
      counts[key][option] = products.filter((p) => matchesSearch(p, q) && matchesFilters(p, filters, key) && valuesFor(p, key).includes(option)).length;
    }
  }
  return counts;
}

export function relatedProducts(all: Product[], current: Product, n = 4): Product[] {
  const tags = new Set(productTags(current).map((t) => t.facet + ":" + t.value));
  return all.filter((p) => p.id !== current.id).map((p) => ({ p, score: productTags(p).reduce((acc, t) => acc + (tags.has(t.facet + ":" + t.value) ? 1 : 0), 0) })).filter((x) => x.score >= 2).sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name)).slice(0, n).map((x) => x.p);
}

export function formatMad(n: number): string {
  return new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(n);
}

export function shopLink(facet: FacetKey, value: string): string {
  const params = new URLSearchParams();
  params.append(facet, value);
  return "/?" + params.toString();
}
