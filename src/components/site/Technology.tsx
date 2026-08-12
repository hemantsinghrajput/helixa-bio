import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, RevealWords } from "./Reveal";
import labRobotics from "@/assets/lab-robotics.jpg";

const tracks = [
  {
    id: "helix-os",
    label: "Helix OS",
    stage: "Platform",
    body: "A sequence-to-assay operating system that translates model output into executable lab protocols, then verifies results against prediction.",
    metrics: [
      ["Cycle time", "38 hrs"],
      ["Prediction accuracy", "94.1%"],
    ],
  },
  {
    id: "foldstack",
    label: "FoldStack",
    stage: "Research",
    body: "Structure-aware generative models trained on 340M folded domains, tuned for immunological targets and delivery stability.",
    metrics: [
      ["Variants / run", "1.2M"],
      ["Novel scaffolds", "7,800"],
    ],
  },
  {
    id: "vector-lab",
    label: "Vector Lab",
    stage: "Delivery",
    body: "Lipid and capsid engineering for tissue-selective delivery, validated in organoid panels before animal work begins.",
    metrics: [
      ["Tissue selectivity", "11.4×"],
      ["Payload retention", "89%"],
    ],
  },
  {
    id: "atlas",
    label: "Atlas",
    stage: "Data",
    body: "A single-cell atlas linking perturbation to phenotype across 62 tissue types, queryable by every team in the company.",
    metrics: [
      ["Cells indexed", "410M"],
      ["Perturbations", "76k"],
    ],
  },
];

export function Technology() {
  const [active, setActive] = useState(tracks[0]!.id);
  const current = tracks.find((t) => t.id === active) ?? tracks[0]!;

  return (
    <section id="technology" className="relative border-y border-border py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow">Technology / Research</p>
            </Reveal>
            <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-semibold">
              <RevealWords text="Four systems, one continuous pipeline" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm text-muted-foreground">
              Select a track to inspect how each layer feeds the next.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="glass-panel overflow-hidden rounded-[2rem]">
            <ul role="tablist" aria-label="Technology tracks" className="divide-y divide-border">
              {tracks.map((t) => {
                const isActive = t.id === active;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActive(t.id)}
                      onMouseEnter={() => setActive(t.id)}
                      className="group relative w-full px-6 py-7 text-left transition-colors duration-300 sm:px-9"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="track-highlight"
                          className="absolute inset-0 bg-primary/8"
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                      <span className="relative flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-mono text-[0.65rem] tracking-[0.24em] text-primary uppercase">
                          {t.stage}
                        </span>
                        <span
                          className={`font-display text-2xl font-semibold transition-transform duration-500 sm:text-3xl ${
                            isActive ? "translate-x-1 text-foreground" : "text-foreground/70"
                          }`}
                        >
                          {t.label}
                        </span>
                      </span>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            key="body"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="relative block overflow-hidden"
                          >
                            <span className="block max-w-lg pt-4 text-sm text-muted-foreground">
                              {t.body}
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <Reveal y={40}>
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-border">
              <img
                src={labRobotics}
                alt="Robotic laboratory arm handling sample vials"
                width={1200}
                height={1504}
                loading="lazy"
                className="h-full min-h-[380px] w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.dl
                    key={current.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="grid grid-cols-2 gap-4"
                  >
                    {current.metrics.map(([k, v]) => (
                      <div key={k} className="glass-panel rounded-xl px-4 py-3">
                        <dt className="text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                          {k}
                        </dt>
                        <dd className="mt-1 font-display text-xl font-semibold text-primary">{v}</dd>
                      </div>
                    ))}
                  </motion.dl>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
