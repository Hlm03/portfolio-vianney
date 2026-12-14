"use client";
import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    try {
      const res = await fetch(site.formspree, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) { setStatus("ok"); form.reset(); }
      else setStatus("error");
    } catch { setStatus("error"); }
  }
  return (
    <section id="contact" className="pb-24 pt-10 md:pb-32">
      <div className="container-page">
        <div className="overflow-hidden rounded-[28px] border border-line bg-dark p-8 text-white md:p-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Contact</p>
          <h2 className="mt-3 max-w-xl text-balance text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">Une idée ? On la construit.</h2>
          <p className="mt-4 max-w-md text-white/55">Appel de découverte gratuit. Réponse sous 24&nbsp;h. Sans engagement.</p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm text-white/70">Nom *</span>
                  <input required name="name" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none ring-accent focus:ring-2" placeholder="Votre nom" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm text-white/70">Email *</span>
                  <input required type="email" name="email" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none ring-accent focus:ring-2" placeholder="vous@startup.com" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm text-white/70">Projet</span>
                <input name="project" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none ring-accent focus:ring-2" placeholder="Startup / produit" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-white/70">Message *</span>
                <textarea required name="message" rows={4} className="w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none ring-accent focus:ring-2" placeholder="Parlez-moi de votre idée…" />
              </label>
              <button type="submit" disabled={status === "loading"} className="btn-pill btn-accent disabled:opacity-60">
                {status === "loading" ? "Envoi…" : "Envoyer le message"} <span aria-hidden>→</span>
              </button>
              {status === "ok" && <p className="text-sm text-accent">Message envoyé. Je vous réponds vite.</p>}
              {status === "error" && <p className="text-sm text-red-300">Erreur d&apos;envoi. Réessayez ou contactez-moi via ComeUp.</p>}
            </form>
            <div className="space-y-4">
              <a href={site.comeup} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
                <p className="text-sm text-white/55">Profil</p>
                <p className="mt-1 font-medium">ComeUp — {site.rating}</p>
              </a>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-white/55">Localisation</p>
                <p className="mt-1 font-medium">{site.location}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-white/55">Stack</p>
                <p className="mt-1 font-medium">Blender · Figma · React · Next.js · Three.js</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
