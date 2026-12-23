"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { Logo } from "./Logo";

/** Pages with no dark photo behind the whole menu. */
const LIGHT_TOP = ["/contact", "/credits"];

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const current = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" as const : undefined);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || open || LIGHT_TOP.includes(path) ? "bg-juniper-deep" : ""}`}>
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="Karvaan Peaks, home" onClick={() => setOpenOn(null)}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}
              className="border-b-2 border-transparent py-2 font-medium transition-colors hover:border-white/50 aria-[current=page]:border-apricot">{n.label}</Link>
          ))}
          <Link href="/contact" className="btn btn-main !min-h-[42px] !py-2">Plan a trip</Link>
        </nav>
        <button type="button" className="-mr-2 grid h-12 w-12 place-items-center md:hidden" aria-expanded={open} aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpenOn(open ? null : path)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="wrap flex h-[calc(100dvh-72px)] flex-col gap-1 bg-juniper-deep pt-6 md:hidden">
          {[...site.nav, { label: "Plan a trip", href: "/contact" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpenOn(null)} aria-current={current(n.href)}
              className="border-b border-white/15 py-4 font-display text-3xl font-semibold aria-[current=page]:text-apricot">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
