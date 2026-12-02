import type { Metadata } from "next";
import Image from "next/image";
import { AWARDS, CITIES, COMMUNITY, EDUCATION, ROLES, type City, type CityId } from "@/lib/experience";
import { CV_PATH } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Gabriela Caballero's experience at Google — AI Foundations, YouTube Shopping, Google Sheets and Google Maps — plus engineering at Globant and Intel, data research at the NYU Furman Center, NYU as a Fulbright Scholar, and community work.",
  alternates: { canonical: "/experience/" },
};

export default function ExperiencePage() {
  // A city's postcard appears right before its first role.
  const seen = new Set<CityId>();

  return (
    <section className="px-4 pb-20 pt-28 md:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rise mb-14 text-center">
          <h1 className="mb-4 bg-gradient-to-r from-primary via-primary-strong to-primary bg-clip-text font-display text-4xl font-bold text-transparent md:text-6xl">
            The Flight Path
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-muted-foreground">
            5+ years at Google turning messy, unstructured data — video, images, spreadsheets and search indices —
            into products people actually use. With a postcard from every city along the way.
          </p>
          <a
            href={CV_PATH}
            download
            className="inline-flex items-center gap-2 rounded-full border border-primary/60 px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary transition hover:bg-primary hover:text-primary-foreground"
          >
            Download CV ↓
          </a>
        </header>

        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-6">
          {ROLES.map((role) => {
            const firstInCity = !seen.has(role.city);
            seen.add(role.city);
            return (
              <div key={role.id} className="space-y-6">
                {firstInCity && <Postcard city={CITIES[role.city]} />}
                <article
                  id={role.id}
                  className="scroll-mt-28 rounded-3xl border border-border/60 bg-card/50 p-6 transition-colors hover:border-primary/60 md:p-8"
                >
                  <div className="mb-4 flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-primary">{role.org}</p>
                      <h3 className="text-xl font-bold md:text-2xl">{role.team}</h3>
                      <p className="text-sm text-muted-foreground">{role.title}</p>
                    </div>
                    <p className="shrink-0 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {role.period}
                    </p>
                  </div>

                  <p className="mb-4 text-muted-foreground">{role.summary}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span aria-hidden className="text-primary">•</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  {(role.more || role.press) && (
                    // Native <details>: no JavaScript, and still in the HTML for crawlers.
                    <details className="mt-6 border-t border-border pt-5">
                      <summary className="w-fit cursor-pointer rounded-2xl bg-muted px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition hover:bg-muted/70 [details[open]_&]:bg-primary [details[open]_&]:text-primary-foreground">
                        Dive deeper
                      </summary>
                      <div className="mt-5 space-y-6">
                        {role.more && (
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {role.more.map((m) => (
                              <div key={m.name} className="rounded-2xl border border-border bg-muted/20 p-5">
                                <h4 className="mb-2 text-sm font-bold">{m.name}</h4>
                                <p className="text-xs leading-relaxed text-muted-foreground">{m.details}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        {role.press && (
                          <div>
                            <h4 className="mb-3 text-sm font-bold text-primary">In the press</h4>
                            <ul className="space-y-2">
                              {role.press.map((p) => (
                                <li key={p.url}>
                                  <a
                                    href={p.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between rounded-xl border border-border bg-muted/20 p-3 text-sm transition hover:border-primary/40"
                                  >
                                    {p.title}
                                    <span aria-hidden className="text-muted-foreground">↗</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </details>
                  )}
                </article>
              </div>
            );
          })}
        </div>

        <SectionTitle>Education &amp; awards</SectionTitle>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EDUCATION.map((e) => (
            <div key={e.school} className="rounded-3xl border border-border/60 bg-card/50 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">{e.school}</p>
              <h3 className="mt-1 font-bold">{e.degree}</h3>
              {e.detail && <p className="mt-2 text-sm text-muted-foreground">{e.detail}</p>}
            </div>
          ))}
          {AWARDS.map((a) => (
            <div key={a.name} className="rounded-3xl border border-border/60 bg-card/50 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Award</p>
              <h3 className="mt-1 font-bold">
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    {a.name} ↗
                  </a>
                ) : (
                  a.name
                )}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.detail}</p>
            </div>
          ))}
        </div>

        <SectionTitle>Community</SectionTitle>
        <ul className="space-y-3 rounded-3xl border border-border/60 bg-card/50 p-6 text-sm text-muted-foreground">
          {COMMUNITY.map((c) => (
            <li key={c} className="flex gap-2">
              <span aria-hidden className="text-primary">•</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 mt-16 flex items-center gap-3 font-display text-2xl font-bold uppercase tracking-wide first-of-type:mt-0">
      <span aria-hidden className="h-[3px] w-8 rounded-full bg-primary" />
      {children}
    </h2>
  );
}

// Each postcard photo gets a playful shape: a star, a postage stamp, and a
// flower, each slightly tilted. Star and flower are SVG masks on a square crop
// (see globals.css); the stamp keeps the photo's natural shape.
const PHOTO_SHAPES = [
  "shape-star -rotate-6",
  "rotate-2 bg-[#fdf6ee] p-1.5 outline-2 outline-dashed outline-offset-[-5px] outline-primary/60 shadow-lg",
  "shape-flower rotate-3",
];

// The personal side of each move, styled as a postcard with a stamp.
function Postcard({ city }: { city: City }) {
  return (
    <aside
      aria-label={`Life in ${city.name}`}
      className="relative rotate-[-0.4deg] rounded-2xl border border-dashed border-primary/40 bg-primary/5 px-4 py-3 md:flex md:items-center md:gap-5"
    >
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
          <span aria-hidden className="text-base">{city.flag}</span>
          Postcard from {city.name} · {city.years}
        </p>
        <p className="mt-1 text-sm italic text-muted-foreground">{city.personal}</p>
      </div>
      <div className="mt-3 flex shrink-0 gap-2 overflow-x-auto md:mt-0">
        {city.photos.map((photo, i) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            // Natural aspect ratio (fixed height, auto width) so portrait
            // photos are never cropped.
            className={`h-20 w-auto shrink-0 transition duration-300 hover:z-10 hover:scale-110 hover:rotate-0 md:h-28 ${PHOTO_SHAPES[i % PHOTO_SHAPES.length]}`}
          />
        ))}
      </div>
    </aside>
  );
}
