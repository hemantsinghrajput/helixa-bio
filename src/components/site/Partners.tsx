import { Reveal } from "./Reveal";

const partners = [
  "Broad Institute",
  "Novaris Bio",
  "Kyoto CellWorks",
  "Aster Genomics",
  "EMBL–Basel",
  "Helvetia Labs",
];

/** Quiet trust strip between hero and the narrative sections. */
export function Partners() {
  return (
    <section aria-label="Research partners" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="text-center font-mono text-[0.65rem] tracking-[0.28em] text-muted-foreground/70 uppercase">
            Co-developing with
          </p>
        </Reveal>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {partners.map((p, i) => (
            <Reveal key={p} delay={i * 0.05}>
              <li className="rounded-full border border-border px-5 py-2.5 font-display text-sm text-foreground/70 transition-colors duration-500 hover:border-primary/50 hover:text-foreground">
                {p}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
