import Link from "next/link";
import { site } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="pb-20 pt-10 md:pb-28">
      <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-3 py-1 text-xs font-medium">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Disponible pour de nouveaux projets
          </span>
          <h2 className="mt-5 text-balance text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
            Bonjour, je suis <span className="text-accent-strong">{site.person.split(" ").slice(-1)}</span>
          </h2>
          <p className="mt-2 text-lg text-muted">{site.title}</p>
          <p className="mt-5 max-w-lg text-muted">
            Freelance basé à {site.location}. J&apos;aide les startups à passer de l&apos;idée au produit avec du design 3D, des interfaces UI/UX et du frontend Next.js — y compris des expériences web 3D (Three.js / WebGL).
          </p>
          <p className="mt-3 max-w-lg text-muted">Vous travaillez directement avec moi, du premier appel à la livraison. {site.rating}.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-pill btn-accent">Réserver un appel <span aria-hidden>→</span></Link>
            <a href={site.comeup} target="_blank" rel="noopener noreferrer" className="btn-pill btn-ghost">Profil ComeUp</a>
          </div>
        </div>
        <div className="relative aspect-[4/5] max-w-md justify-self-center overflow-hidden rounded-[24px] border border-line bg-gradient-to-br from-accent-soft to-bg md:justify-self-end">
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
            <div>
              <p className="text-sm font-medium text-muted">Photo à venir</p>
              <p className="mt-2 text-2xl font-medium text-ink">{site.name}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
