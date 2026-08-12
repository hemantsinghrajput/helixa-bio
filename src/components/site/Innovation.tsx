import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal, RevealWords } from "./Reveal";
import labCells from "@/assets/lab-cells.jpg";

const pillars = [
  {
    title: "Design",
    body: "Generative models propose candidate proteins with predicted binding affinity before a single pipette moves.",
  },
  {
    title: "Build",
    body: "Autonomous benches assemble constructs and run thousands of parallel edits every night.",
  },
  {
    title: "Learn",
    body: "Every assay returns to the model. The platform compounds knowledge with each experiment cycle.",
  },
];

export function Innovation() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const line = useTransform(scrollYProgress, [0.1, 0.75], ["0%", "100%"]);

  return (
    <section id="innovation" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">About / Innovation</p>
            </Reveal>
            <h2 className="mt-6 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.02] font-semibold">
              <RevealWords text="A closed loop between" />{" "}
              <span className="text-bio-gradient">
                <RevealWords text="code and cells" delay={0.1} />
              </span>
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-muted-foreground">
                Discovery used to be a series of disconnected experiments. We rebuilt it as one
                continuous system — prediction, execution and measurement running as a single
                machine that learns while it works.
              </p>
            </Reveal>

            <div ref={ref} className="relative mt-14 pl-8">
              <div className="absolute top-0 left-0 h-full w-px bg-border" aria-hidden="true">
                <motion.div style={{ height: line }} className="w-px bg-primary" />
              </div>
              <ul className="space-y-10">
                {pillars.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.08}>
                    <li>
                      <p className="font-mono text-[0.65rem] tracking-[0.24em] text-primary uppercase">
                        0{i + 1}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{p.body}</p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>

          <Reveal y={40} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-border">
              <motion.img
                src={labCells}
                alt="Fluorescent microscopy of cultured cells"
                width={1200}
                height={912}
                loading="lazy"
                style={{ scale }}
                className="h-[420px] w-full object-cover opacity-70 sm:h-[620px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10">
                <p className="max-w-sm font-display text-xl leading-snug font-medium sm:text-2xl">
                  “The platform ran 12,400 edits while our team slept. It flagged four hits by
                  morning.”
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  Dr. Imani Reyes · Head of Cellular Engineering
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
