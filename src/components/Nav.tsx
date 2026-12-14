"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <nav className={cn(
        "pointer-events-auto flex h-[52px] items-center gap-1 rounded-full border border-ink/10 bg-dark/95 p-1 text-white shadow-lg backdrop-blur-md transition-shadow",
        scrolled && "shadow-xl"
      )}>
        <Link href="/" className="flex size-10 items-center justify-center rounded-full bg-white/5 sm:size-11" aria-label={site.name}>
          <Image src="/assets/logo.png" alt={site.name} width={28} height={28} className="object-contain" priority />
        </Link>
        <ul className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-full px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white">{l.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/#contact" className="btn-pill btn-accent ml-1 hidden sm:inline-flex">Réserver un appel <span aria-hidden>→</span></Link>
        <button type="button" className="ml-1 flex size-10 items-center justify-center rounded-full md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          <span className="flex flex-col gap-1.5">
            <span className={cn("block h-0.5 w-5 bg-white transition", open && "translate-y-2 rotate-45")} />
            <span className={cn("block h-0.5 w-5 bg-white transition", open && "opacity-0")} />
            <span className={cn("block h-0.5 w-5 bg-white transition", open && "-translate-y-2 -rotate-45")} />
          </span>
        </button>
      </nav>
      {open && (
        <div className="pointer-events-auto absolute left-3 right-3 top-16 rounded-2xl border border-ink/10 bg-dark p-4 text-white shadow-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="block rounded-xl px-3 py-3 text-base font-medium" onClick={() => setOpen(false)}>{l.label}</Link></li>
            ))}
          </ul>
          <Link href="/#contact" className="btn-pill btn-accent mt-3 w-full justify-center" onClick={() => setOpen(false)}>Réserver un appel →</Link>
        </div>
      )}
    </header>
  );
}
