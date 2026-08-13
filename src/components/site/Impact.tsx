import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Reveal, RevealWords } from "./Reveal";

const stats = [
  { value: 41, suffix: "", label: "Active therapeutic programs", fill: 0.68 },
  { value: 9.2, suffix: "M", label: "Protein variants screened", decimals: 1, fill: 0.92 },
  { value: 38, suffix: " hrs", label: "Median design-to-assay cycle", fill: 0.42 },
  { value: 62, suffix: "%", label: "Reduction in preclinical spend", fill: 0.62 },
];


function Counter({
  value,
  suffix = "",
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden border-y border-border py-28 sm:py-36">
      <div className="bio-veil pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Statistics / Impact</p>
            </Reveal>
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.04] font-semibold">
              <RevealWords text="Measured in outcomes, not press releases" />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every number below is pulled from the same provenance layer our scientists work in —
              audited quarterly, never rounded up for a deck.
            </p>
          </Reveal>
        </div>

        <dl className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="group border-t border-border pt-6">
                <dt className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-none font-semibold text-bio-gradient">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                </dt>
                <dd className="mt-4 text-sm text-muted-foreground">{s.label}</dd>
                <div
                  className="mt-6 h-[3px] w-full overflow-hidden rounded-full bg-border"
                  aria-hidden="true"
                >
                  <motion.span
                    className="block h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.fill * 100}%` }}
                    viewport={{ once: true, margin: "-12% 0px" }}
                    transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>

    </section>
  );
}
