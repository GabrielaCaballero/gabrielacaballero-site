import type { Metadata } from "next";
import CopyEmail from "@/components/CopyEmail";
import SocialIcon from "@/components/SocialIcon";
import { FEEDBACK_FORM_URL, SOCIALS, type Social } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Gabriela Caballero by email or LinkedIn, see her code on GitHub, follow her on Substack, YouTube or Instagram, or share anonymous feedback.",
  alternates: { canonical: "/contact/" },
};

const primaryTile =
  "min-w-[160px] rounded-2xl border border-primary/60 bg-primary/10 p-8 text-center transition hover:scale-105 hover:border-primary";
const tile =
  "min-w-[120px] rounded-2xl border border-border bg-card/40 px-6 py-5 text-center transition hover:scale-105 hover:border-primary/40";

const PRIMARY = ["LinkedIn", "GitHub"];
const primary = SOCIALS.filter((s) => PRIMARY.includes(s.label));
const others = SOCIALS.filter((s) => !PRIMARY.includes(s.label));

export default function ContactPage() {
  return (
    <section className="px-5 pb-20 pt-28">
      <div className="mx-auto max-w-4xl">
        <header className="rise mb-6 text-center">
          <div
            aria-hidden
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-strong text-primary-foreground shadow-lg shadow-primary/30"
          >
            <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" />
              <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
            </svg>
          </div>
          <h1 className="mb-6 font-display text-6xl font-bold tracking-tight md:text-8xl">CONNECT.</h1>
          <p className="text-lg text-muted-foreground">The fastest way to reach me is email.</p>
        </header>

        <ul className="mt-12 flex flex-wrap justify-center gap-4">
          <li>
            <CopyEmail className={primaryTile} />
          </li>
          {primary.map((s) => (
            <li key={s.label}>
              <SocialLink social={s} className={primaryTile} />
            </li>
          ))}
        </ul>

        <ul className="mb-20 mt-6 flex flex-wrap justify-center gap-3">
          {others.map((s) => (
            <li key={s.label}>
              <SocialLink social={s} className={tile} />
            </li>
          ))}
        </ul>

        <div className="mx-auto max-w-md rounded-2xl border border-border/60 bg-card/30 px-6 py-5 text-center">
          <h2 className="mb-1 text-sm font-bold uppercase tracking-widest">Feedback hub</h2>
          <p className="mb-3 text-sm text-muted-foreground">
            Share <strong>anonymous feedback</strong> to help me grow as a professional and a person.
          </p>
          <a
            href={FEEDBACK_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-widest text-primary underline-offset-4 hover:underline"
          >
            Share feedback ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ social: s, className }: { social: Social; className: string }) {
  return (
    <a href={s.url} target="_blank" rel="noopener noreferrer me" className={`block ${className}`}>
      <span className="mb-3 flex justify-center text-primary">
        <SocialIcon name={s.label} />
      </span>
      <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">{s.label}</span>
    </a>
  );
}
