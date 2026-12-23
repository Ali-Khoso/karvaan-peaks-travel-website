import Link from "next/link";
import { site } from "@/data/site";
import { trips } from "@/data/trips";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-juniper-deep pt-16 pb-8 text-white">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-glacier/80">Small-group mountain trips in northern Pakistan, led from {site.base}.</p>
            <a href={`mailto:${site.email}`} className="mt-4 inline-block py-1 underline decoration-apricot underline-offset-4 break-all">{site.email}</a>
          </div>
          <nav aria-label="Trips">
            <h2 className="mb-3 text-base">Trips</h2>
            <ul>{trips.map((t) => <li key={t.slug}><Link className="inline-block py-1.5 text-glacier/80 hover:text-white" href={`/trips/${t.slug}`}>{t.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="More pages">
            <h2 className="mb-3 text-base">Before you go</h2>
            <ul>{[...site.nav.slice(1), { label: "Contact", href: "/contact" }, { label: "Photo credits", href: "/credits" }].map((n) => <li key={n.href}><Link className="inline-block py-1.5 text-glacier/80 hover:text-white" href={n.href}>{n.label}</Link></li>)}</ul>
          </nav>
        </div>
        <p className="mt-14 border-t border-white/15 pt-6 text-sm text-glacier/70">Karvaan Peaks is a concept project. Trips, prices and contact details are samples.</p>
      </div>
    </footer>
  );
}
