import { useState } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { Reveal, RevealWords } from "./Reveal";

const footerNav = [
  {
    title: "Platform",
    links: [
      { label: "Innovation", href: "#innovation" },
      { label: "Technology", href: "#technology" },
      { label: "Capabilities", href: "#capabilities" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Impact", href: "#impact" },
      { label: "Insights", href: "#insights" },
      { label: "Careers", href: "#contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "programs@helixa.bio", href: "mailto:programs@helixa.bio" },
      { label: "Cambridge, MA", href: "#contact" },
      { label: "Basel · Singapore", href: "#contact" },
    ],
  },
];

function BriefingForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="glass-panel mx-auto mt-12 max-w-2xl rounded-[1.75rem] p-6 text-left sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cta-name" className="block text-xs text-muted-foreground">
            Name
          </label>
          <input
            id="cta-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Dr. Imani Reyes"
            className="mt-2 w-full rounded-xl border border-input bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-ring focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="cta-email" className="block text-xs text-muted-foreground">
            Work email
          </label>
          <input
            id="cta-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@lab.org"
            className="mt-2 w-full rounded-xl border border-input bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-ring focus:outline-none"
          />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="cta-target" className="block text-xs text-muted-foreground">
          Target or programme focus
        </label>
        <textarea
          id="cta-target"
          name="target"
          rows={3}
          placeholder="Autologous CAR-T for solid tumours — looking for delivery + assay support."
          className="mt-2 w-full resize-none rounded-xl border border-input bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-ring focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="glow-ring group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
        >
          {sent ? "Request received" : "Request a briefing"}
          {sent ? (
            <Check className="size-4" />
          ) : (
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          )}
        </button>
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {sent
            ? "Thanks — our programmes team replies within two weeks."
            : "Feasibility read returned within two weeks. No pitch decks."}
        </p>
      </div>
    </form>
  );
}

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-40">
      <div className="bio-veil pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow">Partner with Helixa</p>
        </Reveal>
        <h2 className="mt-6 text-[clamp(2.2rem,6vw,4.6rem)] leading-[1] font-semibold">
          <RevealWords text="Let's put your next therapy" />{" "}
          <span className="text-bio-gradient">
            <RevealWords text="on the bench" delay={0.1} />
          </span>
        </h2>
        <Reveal delay={0.18}>
          <p className="mx-auto mt-7 max-w-xl text-muted-foreground">
            We take on a small number of co-development programs each year. Tell us about your
            target and we'll come back with a feasibility read within two weeks.
          </p>
        </Reveal>
        <Reveal delay={0.26}>
          <BriefingForm />
        </Reveal>
      </div>

      <footer className="relative mx-auto mt-28 max-w-7xl border-t border-border px-5 pt-14 sm:px-8">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-lg font-semibold">
              Helixa<span className="text-primary">.</span>bio
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Autonomous laboratories and generative protein models, running as one continuous
              discovery pipeline.
            </p>
            <a
              href="mailto:programs@helixa.bio"
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary transition-opacity hover:opacity-80"
            >
              <Mail className="size-4" />
              programs@helixa.bio
            </a>
          </div>

          <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-3">
            {footerNav.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[0.65rem] tracking-[0.24em] text-muted-foreground/70 uppercase">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="story-link text-sm text-foreground/75 transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Cambridge · Basel · Singapore — © {new Date().getFullYear()} Helixa Biosciences
          </p>
          <p className="font-mono text-[0.6rem] tracking-[0.22em] text-muted-foreground/60 uppercase">
            Built for programmable biology
          </p>
        </div>
      </footer>
    </section>
  );
}
