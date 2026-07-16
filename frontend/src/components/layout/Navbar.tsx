"use client";

import Link from "next/link";
import Image from "@/components/ui/SmartImage";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Sun, Moon, Phone } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { ROOMS } from "@/lib/data";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle colour theme"
      className="relative grid h-10 w-10 place-items-center rounded-full border border-border/60 text-foreground transition hover:border-gold-500/60 hover:text-gold-500"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  // Every page leads with a dark hero, so the bar is transparent until scrolled.
  const transparent = !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass shadow-soft" : "bg-transparent",
        !scrolled && "border-b border-transparent"
      )}
      style={scrolled ? { background: "var(--nav-scrolled)" } : undefined}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <span
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full border transition-colors",
              transparent ? "border-white/40" : "border-gold-500/50"
            )}
          >
            <Image src="/favicon.svg" alt="" width={22} height={22} className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block font-display text-lg font-semibold tracking-wide transition-colors",
                transparent ? "text-white" : "text-foreground"
              )}
            >
              Reverie
            </span>
            <span
              className={cn(
                "block text-[0.6rem] uppercase tracking-[0.32em] transition-colors",
                transparent ? "text-white/70" : "text-gold-600"
              )}
            >
              Resort
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul
          className={cn(
            "hidden items-center gap-1 lg:flex",
            transparent ? "text-white/90" : "text-foreground/80"
          )}
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            if (link.label === "Rooms") {
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-gold-500",
                      active && "text-gold-500"
                    )}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </Link>
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                      >
                        <div className="glass rounded-3xl p-4 shadow-card" style={{ background: "var(--nav-scrolled)" }}>
                          <div className="grid grid-cols-2 gap-2">
                            {ROOMS.map((room) => (
                              <Link
                                key={room.slug}
                                href={`/rooms/${room.slug}`}
                                className="group flex gap-3 rounded-2xl p-2.5 transition hover:bg-gold-500/10"
                              >
                                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                                  <Image src={room.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-semibold text-foreground">{room.name}</span>
                                  <span className="block truncate text-xs text-muted">{room.bungalow}</span>
                                  <span className="mt-0.5 block text-xs font-medium text-gold-600">৳{room.price.toLocaleString()}+</span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border/60 pt-2">
                            <Link href="/weddings" className="rounded-2xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10 hover:text-gold-600">Weddings & Events →</Link>
                            <Link href="/corporate" className="rounded-2xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-gold-500/10 hover:text-gold-600">Corporate Retreats →</Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-gold-500",
                    active && "text-gold-500"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Magnetic strength={14}>
            <ButtonLink href="/booking" variant="gold" size="sm" className="hidden sm:inline-flex" data-cursor="Book">
              Book Now
            </ButtonLink>
          </Magnetic>
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full lg:hidden",
              transparent ? "text-white" : "text-foreground"
            )}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col bg-surface p-6 shadow-card lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-semibold text-foreground">Reverie</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full border border-border">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {[...NAV_LINKS, { label: "Weddings & Events", href: "/weddings" }, { label: "Corporate Retreats", href: "/corporate" }].map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="block border-b border-border/60 py-3.5 font-display text-lg text-foreground transition hover:text-gold-600"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto space-y-4">
                <ButtonLink href="/booking" variant="gold" className="w-full">
                  Book Your Stay
                </ButtonLink>
                <a href={`tel:${SITE.phones[0].replace(/\s/g, "")}`} className="flex items-center justify-center gap-2 text-sm text-muted">
                  <Phone className="h-4 w-4" /> {SITE.phones[0]}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
