import type { Metadata } from "next";
import Image from "next/image";
import SocialIcon from "@/components/SocialIcon";
import { PROJECTS, type Project } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Side projects Gabriela Caballero builds with Claude end to end: Linguina, a learning-science language app with an eval scoreboard; a personal AI news agent; this website; and sites for small businesses.",
  alternates: { canonical: "/portfolio/" },
};

const STATUS_STYLE: Record<Project["status"], string> = {
  Live: "bg-emerald-500/15 text-emerald-300",
  "In progress": "bg-amber-500/15 text-amber-300",
  Private: "bg-muted text-muted-foreground",
};

const featured = PROJECTS.filter((p) => !p.secondary);
const alsoBuilt = PROJECTS.filter((p) => p.secondary);

export default function PortfolioPage() {
  return (
    <section className="px-4 pb-20 pt-28 md:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="rise mb-14 text-center">
          <h1 className="mb-4 font-display text-5xl font-bold tracking-tight md:text-7xl">MY PORTFOLIO.</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Side projects where I build with Claude end to end: prompts, evals, and shipping to real users.
          </p>
          <a
            href="https://github.com/GabrielaCaballero"
            target="_blank"
            rel="noopener noreferrer me"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition hover:border-primary hover:text-primary"
          >
            <SocialIcon name="GitHub" className="h-4 w-4" /> All my code on GitHub ↗
          </a>
        </header>

        <ul className="space-y-8">
          {featured.map((p, i) => (
            <li key={p.id} id={p.id} className="scroll-mt-28">
              <article
                className={`grid grid-cols-1 overflow-hidden rounded-3xl border border-border/60 bg-card/50 transition-colors hover:border-primary/60 md:grid-cols-5 ${
                  i % 2 ? "md:[&>*:first-child]:order-last" : ""
                }`}
              >
                <ProjectVisual project={p} />

                <div className="p-6 md:col-span-3 md:p-8">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLE[p.status]}`}>
                      {p.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight">{p.name}</h2>
                  <p className="mt-1 text-primary">{p.tagline}</p>
                  <p className="mt-4 text-muted-foreground">{p.description}</p>

                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span aria-hidden className="text-primary">•</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded border border-border/60 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>

                  {p.links.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.links.map((l, j) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            j === 0
                              ? "rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-primary-foreground transition hover:brightness-95"
                              : "rounded-full border border-border px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition hover:border-primary hover:text-primary"
                          }
                        >
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>

        {alsoBuilt.length > 0 && (
          <>
            <h2 className="mb-6 mt-20 flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-wide">
              <span aria-hidden className="h-[3px] w-8 rounded-full bg-primary" />
              Also built
            </h2>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {alsoBuilt.map((p) => (
                <li key={p.id} id={p.id} className="scroll-mt-28">
                  <article className="flex h-full flex-col rounded-2xl border border-border/60 bg-card/30 p-5 transition-colors hover:border-primary/40">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLE[p.status]}`}>
                        {p.status}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{p.year}</span>
                    </div>
                    <h3 className="font-bold">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                    <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/80">
                      {p.stack.join(" · ")}
                    </p>
                    {p.links.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-4 pt-4 text-xs font-bold uppercase tracking-widest">
                        {p.links.map((l) => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary underline-offset-4 hover:underline"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

function ProjectVisual({ project: p }: { project: Project }) {
  if (p.image) {
    return (
      <div className="relative min-h-56 bg-gradient-to-br from-primary/20 via-background to-primary/5 md:col-span-2">
        <Image
          src={p.image.src}
          alt={p.image.alt}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className={p.image.fit === "contain" ? "object-contain p-6" : "object-cover"}
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className="flex min-h-40 items-center justify-center bg-gradient-to-br from-primary/25 via-background to-primary/5 text-6xl md:col-span-2"
    >
      {p.emoji}
    </div>
  );
}
