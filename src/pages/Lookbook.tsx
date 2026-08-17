import { Link } from "react-router-dom";

const stills = [
  { src: "/images/olive.png", caption: "Olea on an Anfa terrace. Silver leaf, Atlantic wind." },
  { src: "/images/bowl.png", caption: "Tamegroute green — copper, fire, a bowl that is never the same twice." },
  { src: "/images/pots.png", caption: "Ourika clay, still porous, still honest." },
  { src: "/images/monstera.png", caption: "Fenestrations for a Sidi Belyout living room." },
  { src: "/images/agave.png", caption: "A courtyard rosette. Direct sun, rare water." },
  { src: "/images/pothos.png", caption: "Hanging kit, Maarif atelier, Friday packing." },
];

export function Lookbook() {
  return (
    <main>
      <section className="relative h-[70vw] max-h-[640px] min-h-[320px] overflow-hidden bg-charcoal">
        <img src="/images/hero.png" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-4 pb-10 md:px-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-plaster/80">Lookbook · 2026</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-plaster md:text-7xl">
            Three rooms, one courtyard.
          </h1>
        </div>
      </section>

      <article className="mx-auto max-w-[1440px] px-4 py-16 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Maarif, Anfa, Sidi Belyout.</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-charcoal">
              Palma is not a greenhouse chain. It is a Casablanca holding room for plants that can live in apartments, and clay that can live next to them. The shop is a filter because the stock is mixed on purpose: a snake plant for a dark corridor, a Tamegroute bowl for a table that already has olives on it.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
              Ourika clay is the terracotta we trust with olives. Tamegroute green is the glaze we do not try to match. Imported plants acclimate in the atelier before they go to a balcony.
            </p>
          </div>
          <p className="font-display text-2xl leading-snug text-sap lg:pt-10">
            If a shop hides its filters, it is not sure what it sells. We put every facet on the homepage.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stills.map((s) => (
            <figure key={s.src + s.caption} className="group">
              <div className="overflow-hidden bg-sage">
                <img src={s.src} alt="" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <figcaption className="mt-3 text-sm leading-relaxed text-charcoal">{s.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-10">
          <p className="max-w-md font-display text-3xl font-semibold tracking-tight">
            The catalogue is the editorial.
          </p>
          <Link to="/" className="rounded-full bg-sap px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-plaster">
            Open the shop
          </Link>
        </div>
      </article>
    </main>
  );
}
