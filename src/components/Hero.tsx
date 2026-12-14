import Link from "next/link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36">
      <div className="container-page text-center">
        <p className="mb-4 text-sm font-medium tracking-wide text-muted">{site.location} · {site.rating}</p>
        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
          De l&apos;idée au <span className="hl">produit</span>
          <span className="mt-1 block">3D &amp; digital.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg">
          Design 3D, UI/UX et frontend Next.js pour startups. Une seule personne, de la vision au lancement — sans friction d&apos;agence.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/#contact" className="btn-pill btn-accent">Réserver un appel gratuit <span aria-hidden>→</span></Link>
          <Link href="/#work" className="btn-pill btn-ghost">Voir les projets</Link>
        </div>
      </div>
      <div className="mt-14 overflow-hidden sm:mt-16">
        <div className="hero-marquee flex w-max gap-4 px-4">
          {[1,2,3,4,5,6,7,8].map((i) => (
            <div key={i} className="h-40 w-56 shrink-0 rounded-2xl border border-line shadow-sm sm:h-48 sm:w-72"
              style={{ background: i % 2 === 0 ? "linear-gradient(145deg, #fff4e0 0%, #f7f6f3 60%)" : "linear-gradient(145deg, #161625 0%, #0d0d1a 70%)" }} />
          ))}
        </div>
      </div>
    </section>
  );
}
