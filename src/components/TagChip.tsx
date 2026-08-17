type Props = {
  label: string;
  active?: boolean;
  count?: number;
  dimmed?: boolean;
  onClick?: () => void;
  dismiss?: boolean;
}

export function TagChip({ label, active, count, dimmed, onClick, dismiss }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={dimmed && !active}
      className={
        "chip max-w-full transition-colors duration-200 " +
        (active
          ? "border-sap bg-sap text-plaster"
          : dimmed
            ? "cursor-not-allowed opacity-35"
            : "bg-plaster/40 text-charcoal hover:border-ink hover:bg-sage")
      }
    >
      <span className="truncate">{label}</span>
      {typeof count === "number" && (
        <span className="tabular-nums opacity-70">{count}</span>
      )}
      {dismiss && <span aria-hidden="true">×</span>}
    </button>
  );
}
