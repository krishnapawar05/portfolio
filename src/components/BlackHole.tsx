import { useEffect, useRef } from "react";

export function BlackHole() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    const stars = Array.from({ length: 650 }, () => [Math.random(), Math.random(), Math.random()]);
    // Trace the lower rim from left to right, spreading into a disk at both edges. Inner bands move faster.
    const bands = Array.from({ length: 145 }, (_, i) => {
      const t = (i + Math.random()) / 145;
      const r = 1 + 0.65 * t * t;
      const path = new Path2D();
      const lift = 0.008 + t * t * 0.26;
      path.moveTo(-5, lift * 1.8);
      path.quadraticCurveTo(-r, lift, -r, 0);
      path.arc(0, 0, r, Math.PI, 0, true);
      path.quadraticCurveTo(r, lift, 5, lift * 1.8);
      return { path, r, phase: Math.random() * 10, alpha: (1 - t) * (0.15 + Math.random() * 0.6) };
    });

    let frame = 0;
    let visible = false;
    let last = -Infinity;
    const draw = (time: number) => {
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
      if (time - last < 1000 / 30) return;
      last = time;
      const { width: w, height: h } = canvas;
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#040404";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const [x, y, size] of stars) {
        ctx.globalAlpha = size * 0.6;
        ctx.fillRect(x * w, y * h, size * 2, size * 2);
      }
      ctx.save();
      const radius = Math.min(w * 0.35, h * 0.42);
      ctx.translate(w / 2, 0);

      ctx.scale(radius, radius);
      ctx.globalAlpha = 1;
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 2.7);
      glow.addColorStop(0, "black");
      glow.addColorStop(0.35, "#000000");
      glow.addColorStop(0.38, "#ffffff");
      glow.addColorStop(0.41, "#777777");
      glow.addColorStop(0.55, "#191919");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(-3, -3, 6, 6);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = "#ffffff";
      for (const { path, phase, alpha, r } of bands) {
        ctx.setLineDash([0.12 + phase * 0.05, 0.08, 0.04, 0.24]);
        ctx.lineDashOffset = phase - time * 0.001 / (r * r);
        ctx.globalAlpha = alpha * 0.065;
        ctx.lineWidth = 0.055;
        ctx.stroke(path);
        ctx.globalAlpha = alpha * 0.65;
        ctx.lineWidth = 0.006;
        ctx.stroke(path);
      }
      ctx.restore();
    }

    function restart() {
      cancelAnimationFrame(frame);
      last = -Infinity;
      if (visible) draw(performance.now());
    }
    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 1920 / canvas.clientWidth);
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    motion.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}
