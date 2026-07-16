import type { SVGProps } from "react";

/** Brand glyphs — lucide dropped social icons, so we ship our own. */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22.5 6.9a2.8 2.8 0 0 0-1.95-2C18.8 4.5 12 4.5 12 4.5s-6.8 0-8.55.45A2.8 2.8 0 0 0 1.5 6.9 29 29 0 0 0 1.05 12a29 29 0 0 0 .45 5.1 2.8 2.8 0 0 0 1.95 2C5.2 19.5 12 19.5 12 19.5s6.8 0 8.55-.4a2.8 2.8 0 0 0 1.95-2 29 29 0 0 0 .45-5.1 29 29 0 0 0-.45-5.1z" />
      <path d="m9.75 15.02 5.75-3.27-5.75-3.27z" fill="currentColor" stroke="none" />
    </svg>
  );
}
