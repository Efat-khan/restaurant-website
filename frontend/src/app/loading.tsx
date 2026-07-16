export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] grid place-items-center bg-background">
      <div className="flex flex-col items-center gap-6">
        <span className="relative grid h-20 w-20 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-gold-500/40" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-gold-500 [animation-duration:1.1s]" />
          <svg viewBox="0 0 64 64" className="h-9 w-9">
            <path d="M32 12c-9 8-14 16-14 24a14 14 0 0 0 28 0c0-8-5-16-14-24Z" fill="none" stroke="var(--color-gold-500)" strokeWidth="2.4" />
            <path d="M32 20v28" stroke="var(--color-gold-500)" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </span>
        <p className="font-display text-lg tracking-wide text-foreground">Reverie<span className="text-gold-500">.</span></p>
      </div>
    </div>
  );
}
