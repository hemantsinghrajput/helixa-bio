import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { HelixCanvas } from "./HelixCanvas";
import { RevealWords } from "./Reveal";
import heroHelix from "@/assets/hero-helix.jpg";

const ticker = [
  "CRISPR base editing",
  "mRNA delivery",
  "protein folding models",
  "organoid screening",
  "single-cell atlases",
  "autonomous wet-lab",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pt-44">
      <div className="bio-veil pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8">
        <motion.div style={reduced ? undefined : { y: copyY, opacity: fade }}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Programmable biology · Est. 2019
          </motion.p>

          <h1 className="mt-6 text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.95] font-semibold">
            <RevealWords text="We engineer" />
            <br />
            <span className="text-bio-gradient">
              <RevealWords text="living systems" delay={0.12} />
            </span>
            <br />
            <RevealWords text="that heal." delay={0.24} />
          </h1>

          <motion.p
            className="mt-7 max-w-xl text-base text-muted-foreground sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
          >
            Helixa pairs autonomous laboratories with generative protein models to design cell
            therapies in weeks, not years — from first hypothesis to clinical-grade candidate.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58 }}
          >
            <a
              href="#innovation"
              className="glow-ring group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              Explore the platform
              <ArrowDownRight className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#technology"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
            >
              Research pipeline
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              ["41", "programs in pipeline"],
              ["9.2M", "protein variants screened"],
              ["3", "clinical partnerships"],
            ].map(([value, label], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 + i * 0.1 }}
              >
                <dt className="font-display text-2xl font-semibold sm:text-3xl">{value}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{label}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <motion.img
              src={heroHelix}
              alt="Luminous translucent DNA double helix"
              width={1408}
              height={1408}
              style={reduced ? undefined : { y: imgY }}
              className="absolute inset-0 size-full rounded-[2.5rem] object-cover opacity-60 mix-blend-screen"
            />
            <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-border" />
            <HelixCanvas className="absolute inset-0 size-full cursor-crosshair touch-none" />
            <div className="glass-panel float-slow absolute -bottom-6 left-2 rounded-2xl px-5 py-4 sm:left-6">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-primary uppercase">
                live sequencing
              </p>
              <p className="mt-1 font-display text-lg font-semibold">ATG·CGC·TTA·GGC</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-24 flex overflow-hidden border-y border-border py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-mono text-xs tracking-[0.22em] text-muted-foreground uppercase">
              {t}
              <span className="size-1 rounded-full bg-primary" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
