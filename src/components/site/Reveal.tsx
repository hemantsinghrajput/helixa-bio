import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/** Scroll-triggered entrance wrapper used across all sections. */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className ?? ""}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

type WordsProps = {
  text: string;
  className?: string;
  delay?: number;
};

/** Per-word masked reveal for headlines. */
export function RevealWords({ text, className, delay = 0 }: WordsProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const words = text.split(" ");
  const show = reduced || inView;

  return (
    <span ref={ref} className={className ?? ""}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden py-[0.08em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={false}
            animate={{ y: show ? "0%" : "115%", opacity: show ? 1 : 0 }}
            transition={{
              duration: 0.9,
              delay: show ? delay + i * 0.055 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
