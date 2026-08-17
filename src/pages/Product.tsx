import { Link, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { products, getProduct } from "../data/products";
import { formatMad, productTags, relatedProducts, shopLink } from "../lib/catalog";

export function Product() {
  const { slug } = useParams();
  const product = slug ? getProduct(slug) : undefined;
  const { add } = useCart();

  if (!product) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-20 md:px-6">
        <p className="font-display text-3xl font-semibold">This piece left the atelier.</p>
        <Link to="/" className="mt-4 inline-block text-[11px] uppercase tracking-[0.2em] text-sap">
          Back to shop
        </Link>
      </main>
    );
  }

  const tags = productTags(product);
  const related = relatedProducts(products, product);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 md:px-6 md:py-12">
      <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal/70">
        <Link to="/" className="hover:text-ink">Shop</Link>
        <span className="mx-2">/</span>
        {product.id}
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden bg-sage">
          <img src={product.image} alt={product.alt} className="aspect-[4/5] w-full object-cover" />
        </div>
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl tabular-nums">
            {product.compareAt && (
              <span className="mr-2 text-ink/35 line-through">{formatMad(product.compareAt)}</span>
            )}
            {formatMad(product.price)}
          </p>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-charcoal">{product.blurb}</p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-charcoal/80">{product.story}</p>
          {product.care && (
            <p className="mt-4 max-w-lg border-l-2 border-sap pl-4 text-sm leading-relaxed">
              <span className="font-display text-[11px] uppercase tracking-[0.18em] text-sap">Care</span>
              <br />
              {product.care}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <Link key={t.facet + t.value} to={shopLink(t.facet, t.value)}>
                <span className="chip hover:border-sap hover:bg-sage">{t.value}</span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => add(product)}
            className="mt-10 rounded-full bg-sap px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-plaster"
          >
            Add to bag
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Related by tags</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
