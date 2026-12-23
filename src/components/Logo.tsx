/** A line of travellers (karvaan) climbing to a peak. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="0 0 44 28" className="h-7 w-11" fill="none" aria-hidden="true">
        <path d="M2 26 17 8l6 7 7-13 12 24" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        <g fill="var(--color-apricot)"><circle cx="9" cy="26" r="2" /><circle cx="16" cy="22.5" r="2" /><circle cx="23" cy="23" r="2" /><circle cx="30" cy="17" r="2" /></g>
      </svg>
      <span className="font-display text-[1.15rem] font-semibold tracking-tight [font-stretch:112%]">Karvaan Peaks</span>
    </span>
  );
}
