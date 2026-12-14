import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-dark py-12 text-white">
      <div className="container-page grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-medium">{site.name}</p>
          <p className="mt-1 text-sm text-white/50">{site.title}<br />{site.location}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Navigation</p>
          <ul className="mt-3 space-y-2">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-sm text-white/70 hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40">Liens</p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><a href={site.comeup} target="_blank" rel="noopener noreferrer" className="hover:text-white">ComeUp</a></li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-xs text-white/40">
        © 2026 {site.person}. Tous droits réservés.
      </div>
    </footer>
  );
}
