export const FACETS = {
  kind: ["Plant", "Pot", "Vessel", "Set"],
  light: ["Low", "Bright indirect", "Direct sun"],
  water: ["Rare", "Weekly", "Thirsty"],
  size: ["XS", "S", "M", "L", "Statement"],
  pet: ["Pet-safe", "Keep away"],
  origin: ["Casablanca atelier", "Ourika", "Tamegroute", "Imported"],
  material: ["Terracotta", "Stoneware", "Glazed", "Concrete", "Mix"],
  stock: ["In stock", "1 left", "Made to order"],
  extras: ["Beginner", "Air-purifying", "Hanging", "Outdoor", "New", "Sale"],
} as const;

export type FacetKey = keyof typeof FACETS;

export const FACET_ORDER: FacetKey[] = [
  "kind",
  "light",
  "water",
  "size",
  "pet",
  "origin",
  "material",
  "stock",
  "extras",
];

export const FACET_LABELS: Record<FacetKey, string> = {
  kind: "Kind",
  light: "Light",
  water: "Water",
  size: "Size",
  pet: "Pets",
  origin: "Origin",
  material: "Material",
  stock: "Stock",
  extras: "Notes",
};

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price ↑" },
  { id: "price-desc", label: "Price ↓" },
  { id: "name", label: "Name" },
  { id: "care", label: "Easiest care" },
  { id: "pet", label: "Pet-safe first" },
] as const;

export type SortId = (typeof SORTS)[number]["id"];

export const QUICK_TAGS: { facet: FacetKey; value: string }[] = [
  { facet: "pet", value: "Pet-safe" },
  { facet: "extras", value: "Beginner" },
  { facet: "extras", value: "Sale" },
  { facet: "extras", value: "Hanging" },
  { facet: "extras", value: "New" },
  { facet: "extras", value: "Outdoor" },
];

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  image: string;
  alt: string;
  blurb: string;
  story: string;
  care?: string;
  kind: string;
  light?: string;
  water?: string;
  size: string;
  pet?: string;
  origin: string;
  material: string;
  stock: string;
  extras: string[];
  featured?: boolean;
  createdAt: string;
};

export type Filters = Record<FacetKey, string[]>;
