import Link from "next/link";
import { services } from "@/lib/site";

export function Services() {
  return (
    <section id="services" className="pb-20 pt-10 md:pb-28 md:pt-16">
      <div className="container-page">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent-strong">Services</p>
            <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">Un studio solo.<br />Une méthode claire.</h2>
          </div>
          <p className="max-w-md text-muted md:justify-self-end">Chaque livrable est pensé pour des startups : vitesse, clarté et résultats — pas seulement du beau.</p>
        </div>
        <ul className="divide-y divide-line border-t border-line">
          {services.map((s) => (
            <li key={s.id} className="grid gap-4 py-8 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-8">
              <span className="font-mono text-sm text-muted">{s.num}</span>
              <div>
                <h3 className="text-xl font-medium sm:text-2xl">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.subtitle}</p>
                <p className="mt-3 max-w-2xl text-muted">{s.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-bg-elevated px-3 py-1 text-xs font-medium text-ink">{t}</span>
                  ))}
                </div>
              </div>
              <Link href="/#contact" className="hidden size-11 items-center justify-center rounded-full border border-line transition hover:bg-accent hover:border-accent md:flex" aria-label={`Discuter de ${s.title}`}>→</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
