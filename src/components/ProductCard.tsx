import { Link } from "react-router-dom";
import { formatMad, productTags } from "../lib/catalog";
import type { Product } from "../types";

export function ProductCard({ product }: { product: Product }) {
  const tags = productTags(product).filter((t) => t.facet !== "stock").slice(0, 4);
  const visible = tags.slice(0, 2);
  const extra = tags.slice(2);

  return (
    <article className="group">
      <Link to={"/product/" + product.slug} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-sage">
          <img
            src={product.image}
            alt={product.alt}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {product.extras.includes("Sale") && (
            <span className="absolute left-2 top-2 chip border-0 bg-clay text-plaster">Sale</span>
          )}
          {product.stock === "1 left" && (
            <span className="absolute right-2 top-2 chip border-0 bg-ink text-plaster">1 left</span>
          )}
        </div>
        <div className="pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-[1.05rem] font-semibold leading-tight tracking-tight">
              {product.name}
            </h2>
            <p className="shrink-0 text-sm tabular-nums text-charcoal">
              {product.compareAt && (
                <span className="mr-1.5 text-ink/35 line-through">{formatMad(product.compareAt)}</span>
              )}
              {formatMad(product.price)}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {visible.map((t) => (
              <span key={t.facet + t.value} className="chip bg-sage/70 text-charcoal">
                {t.value}
              </span>
            ))}
            {extra.map((t) => (
              <span
                key={t.facet + t.value}
                className="chip bg-sage/70 text-charcoal max-md:inline-flex md:hidden md:group-hover:inline-flex"
              >
                {t.value}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
