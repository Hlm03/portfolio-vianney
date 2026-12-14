import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section id="process" className="on-dark py-20 md:py-28">
      <div className="container-page">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">Méthode</p>
        <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">De l&apos;idée au lancement, étape par étape.</h2>
        <p className="mt-4 max-w-lg text-white/55">Une seule personne du premier appel à la livraison. Des étapes claires, sans surprise.</p>
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <li key={step.num} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <span className="font-mono text-sm text-accent">{step.num}</span>
              <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm text-white/55">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
