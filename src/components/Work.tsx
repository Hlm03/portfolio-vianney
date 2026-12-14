import Link from "next/link";

const projects = [
  { title: "Modélisation produit", category: "Design 3D", year: "2025", tone: "warm" },
  { title: "Animation publicitaire", category: "3D · Motion", year: "2025", tone: "dark" },
  { title: "VFX intégration", category: "VFX", year: "2024", tone: "warm" },
  { title: "Visualisation architecturale", category: "Archviz", year: "2024", tone: "dark" },
];

export function Work() {
  return (
    <section id="work" className="pb-20 pt-10 md:pb-28">
      <div className="container-page">
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent-strong">Projets sélectionnés</p>
            <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">De vrais livrables pour de vrais clients.</h2>
          </div>
          <p className="max-w-md text-muted md:justify-self-end">
            Études de cas 3D, UI et web — chaque carte ouvrira bientôt une page détaillée. En attendant,{" "}
            <Link href="/#contact" className="underline underline-offset-2">parlons de votre projet</Link>.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="group relative overflow-hidden rounded-[20px] border border-line bg-bg-elevated shadow-sm transition hover:shadow-md">
              <div className="aspect-[16/10] w-full" style={{
                background: p.tone === "dark" ? "linear-gradient(160deg, #1a1a2e 0%, #0d0d1a 100%)" : "linear-gradient(160deg, #fff4e0 0%, #f0ebe3 100%)",
              }} />
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-xs font-medium text-muted">{p.category} · {p.year}</p>
                  <h3 className="mt-1 text-lg font-medium">{p.title}</h3>
                </div>
                <span className="flex size-10 items-center justify-center rounded-full border border-line transition group-hover:bg-accent group-hover:border-accent">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
