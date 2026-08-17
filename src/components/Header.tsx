import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function navClass({ isActive }: { isActive: boolean }) {
  return (
    "text-[11px] font-medium tracking-[0.22em] uppercase transition-colors " +
    (isActive ? "text-sap" : "text-charcoal/70 hover:text-ink")
  );
}

export function Header() {
  const { count, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-plaster/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-4 md:px-6">
        <Link to="/" className="font-display text-[1.35rem] font-extrabold leading-none tracking-tight">
          Palma
        </Link>
        <nav className="flex items-center gap-6">
          <NavLink to="/" end className={navClass}>
            Shop
          </NavLink>
          <NavLink to="/lookbook" className={navClass}>
            Lookbook
          </NavLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-[11px] font-medium tracking-[0.22em] uppercase text-charcoal/70 hover:text-ink"
          >
            Bag{count > 0 ? " · " + count : ""}
          </button>
        </nav>
      </div>
    </header>
  );
}
