import { useEffect, useRef } from "react";

/**
 * Interactive DNA helix rendered on canvas.
 * - Rotates continuously, accelerating with scroll velocity
 * - Strands bend toward the pointer (hover/touch)
 * - Respects prefers-reduced-motion and pauses when off-screen
 */
export function HelixCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(document.documentElement);
    const bio = styles.getPropertyValue("--bio").trim() || "oklch(0.86 0.19 162)";
    const cyan = styles.getPropertyValue("--cyanide").trim() || "oklch(0.8 0.13 205)";

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };
    const onLeave = () => {
      pointer.tx = 0.5;
      pointer.ty = 0.5;
    };

    let scrollVel = 0;
    let lastScroll = window.scrollY;
    const onScroll = () => {
      scrollVel += (window.scrollY - lastScroll) * 0.0009;
      lastScroll = window.scrollY;
    };

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("pointermove", onPointer);
    canvas.addEventListener("pointerleave", onLeave);

    const RUNGS = 34;
    let phase = 0;
    let raf = 0;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      scrollVel *= 0.92;
      phase += (reduced ? 0.002 : 0.0085) + scrollVel;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 + (pointer.x - 0.5) * width * 0.12;
      const amp = Math.min(width, height) * 0.17;
      const top = height * 0.06;
      const span = height * 0.88;
      const tilt = (pointer.y - 0.5) * 0.5;

      type Node = { x: number; y: number; z: number };
      const strandA: Node[] = [];
      const strandB: Node[] = [];

      for (let i = 0; i <= RUNGS; i++) {
        const t = i / RUNGS;
        const y = top + span * t;
        const a = t * Math.PI * 3.1 + phase * Math.PI * 2 + tilt * t * 2;
        const breathe = 1 + Math.sin(phase * 4 + t * 5) * 0.05;
        strandA.push({ x: cx + Math.sin(a) * amp * breathe, y, z: Math.cos(a) });
        strandB.push({
          x: cx + Math.sin(a + Math.PI) * amp * breathe,
          y,
          z: Math.cos(a + Math.PI),
        });
      }

      // Rungs (base pairs)
      for (let i = 0; i <= RUNGS; i++) {
        const a = strandA[i]!;
        const b = strandB[i]!;
        const depth = (a.z + 1) / 2;
        ctx.beginPath();
        ctx.strokeStyle = i % 3 === 0 ? cyan : bio;
        ctx.globalAlpha = 0.16 + depth * 0.5;
        ctx.lineWidth = 1 + depth * 1.6;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Backbones
      const backbone = (nodes: Node[], color: string) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = color;
        ctx.shadowBlur = 18;
        nodes.forEach((n, i) => (i === 0 ? ctx.moveTo(n.x, n.y) : ctx.lineTo(n.x, n.y)));
        ctx.stroke();
        ctx.shadowBlur = 0;
      };
      backbone(strandA, bio);
      backbone(strandB, cyan);

      // Nucleotide nodes
      [...strandA, ...strandB].forEach((n) => {
        const depth = (n.z + 1) / 2;
        ctx.beginPath();
        ctx.globalAlpha = 0.35 + depth * 0.65;
        ctx.fillStyle = depth > 0.5 ? bio : cyan;
        ctx.arc(n.x, n.y, 1.4 + depth * 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label="Interactive animated DNA double helix visual"
    />
  );
}
