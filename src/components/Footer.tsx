export function Footer() {
  return (
    <footer className="border-t border-ink/10 px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">Palma</p>
          <p className="mt-1 text-sm text-charcoal/70">Maarif · Anfa · Sidi Belyout</p>
        </div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/60">
          Frontend prototype · MAD · Casablanca
        </p>
      </div>
    </footer>
  );
}
