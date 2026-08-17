import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatMad } from "../lib/catalog";

export function CartDrawer() {
  const { open, setOpen, lines, inc, dec, remove, total } = useCart();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Bag">
      <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-plaster shadow-none">
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-xl font-semibold tracking-tight">Bag</h2>
          <button type="button" onClick={() => setOpen(false)} className="text-[11px] uppercase tracking-[0.22em]">
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="text-sm text-charcoal/80">
              Empty. The atelier is still here when you are ready.
            </p>
          ) : (
            <ul className="space-y-4">
              {lines.map((l) => (
                <li key={l.product.id} className="flex gap-3">
                  <img src={l.product.image} alt="" className="h-20 w-16 object-cover" />
                  <div className="min-w-0 flex-1">
                    <Link to={"/product/" + l.product.slug} onClick={() => setOpen(false)} className="font-display font-semibold leading-tight">
                      {l.product.name}
                    </Link>
                    <p className="mt-1 text-sm tabular-nums">{formatMad(l.product.price)}</p>
                    <div className="mt-2 flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
                      <button type="button" onClick={() => dec(l.product.id)}>−</button>
                      <span className="tabular-nums">{l.qty}</span>
                      <button type="button" onClick={() => inc(l.product.id)}>+</button>
                      <button type="button" onClick={() => remove(l.product.id)} className="ml-auto text-clay">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-ink/10 px-5 py-4">
          <p className="flex justify-between font-display text-lg">
            <span>Total</span>
            <span className="tabular-nums">{formatMad(total)}</span>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
            This is a frontend prototype. There is no checkout — the bag only lives in this browser tab.
          </p>
        </div>
      </aside>
    </div>
  );
}
