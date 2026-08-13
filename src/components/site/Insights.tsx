import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealWords } from "./Reveal";
import cells from "@/assets/lab-cells.jpg";
import robotics from "@/assets/lab-robotics.jpg";
import helix from "@/assets/hero-helix.jpg";

const posts = [
  {
    image: cells,
    alt: "Fluorescent microscopy of engineered cells",
    tag: "Research note",
    date: "Aug 2026",
    read: "6 min",
    title: "What 9.2 million protein variants taught us about potency",
    excerpt:
      "Scaling screening changed the question. It is no longer which candidate works — it is which candidate keeps working in human tissue.",
  },
  {
    image: robotics,
    alt: "Robotic arm operating an automated laboratory",
    tag: "Platform",
    date: "Jul 2026",
    read: "4 min",
    title: "Designing a wet-lab that runs while the team sleeps",
    excerpt:
      "Provenance for every plate, well and read. How we closed the loop between model prediction and physical execution.",
  },
  {
    image: helix,
    alt: "Luminous DNA double helix",
    tag: "Perspective",
    date: "Jun 2026",
    read: "8 min",
    title: "Programmable biology needs a new regulatory grammar",
    excerpt:
      "GxP documentation generated alongside the data, not months after it — and why that shortens every downstream conversation.",
  },
];

/** Insights / newsroom grid — editorial counterweight to the platform sections. */
export function Insights() {
  return (
    <section id="insights" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Insights / Newsroom</p>
            </Reveal>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-semibold">
              <RevealWords text="Field notes from the lab floor" />
            </h2>
          </div>
          <Reveal delay={0.15}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
            >
              Subscribe to the digest
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.09}>
              <article className="group h-full">
                <a
                  href="#insights"
                  className="glass-panel flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-transform duration-500 hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      className="size-full object-cover opacity-80 transition-transform duration-[1.2s] ease-[var(--ease-bio)] group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-background/70 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.22em] text-primary uppercase backdrop-blur">
                      {p.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground/70 uppercase">
                      {p.date} · {p.read} read
                    </p>
                    <h3 className="mt-4 text-lg leading-snug font-semibold transition-colors duration-300 group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {p.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                      Read the note
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
