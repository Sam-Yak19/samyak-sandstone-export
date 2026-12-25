const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const btnPrimary = `${base} bg-primary text-primary-foreground hover:bg-primary-strong`;
export const btnOutline = `${base} border border-foreground text-foreground hover:bg-foreground hover:text-background`;
export const btnOnDark = `${base} border border-charcoal-foreground/70 text-charcoal-foreground hover:bg-charcoal-foreground hover:text-charcoal`;
export const textLink =
  "inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-primary hover:text-primary-strong";
