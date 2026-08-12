import { Dna, FlaskConical, Microscope, Cpu, ShieldCheck, Waves } from "lucide-react";
import { Reveal, RevealWords } from "./Reveal";

const services = [
  {
    icon: Dna,
    title: "Genome editing",
    body: "High-fidelity base and prime editing with off-target profiling built into every run.",
  },
  {
    icon: Cpu,
    title: "In-silico design",
    body: "Model-led candidate generation, ranked by predicted potency and manufacturability.",
  },
  {
    icon: FlaskConical,
    title: "Assay automation",
    body: "24/7 robotic execution with full provenance for every plate, well and read.",
  },
  {
    icon: Microscope,
    title: "Organoid screening",
    body: "Human-relevant tissue models that surface toxicity before it reaches the clinic.",
  },
  {
    icon: Waves,
    title: "Delivery engineering",
    body: "Tunable lipid and capsid systems designed for tissue-selective payload release.",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory science",
    body: "GxP-ready documentation generated alongside the data, not months after it.",
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Capabilities</p>
        </Reveal>
        <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-semibold">
          <RevealWords text="Everything a therapeutic program needs, under one roof" />
        </h2>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.07}>
              <article className="group relative h-full bg-background p-8 transition-colors duration-500 hover:bg-surface sm:p-10">
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-700 group-hover:scale-x-100" />
                <s.icon
                  className="size-7 text-primary transition-transform duration-500 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
                <h3 className="mt-7 text-lg font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <span className="mt-8 block font-mono text-[0.65rem] tracking-[0.24em] text-muted-foreground/60 uppercase">
                  0{i + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
