import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealWords } from "./Reveal";

export function FinalCta() {
  return (
    <section id="contact" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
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
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:programs@helixa.bio"
              className="glow-ring group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              Request a briefing
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="mx-auto mt-28 max-w-7xl border-t border-border px-5 pt-10 sm:px-8">
        <div className="flex flex-col gap-6 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-base font-semibold">
            Helixa<span className="text-primary">.</span>bio
          </p>
          <p className="text-xs text-muted-foreground">
            Cambridge · Basel · Singapore — © {new Date().getFullYear()} Helixa Biosciences
          </p>
        </div>
      </footer>
    </section>
  );
}
