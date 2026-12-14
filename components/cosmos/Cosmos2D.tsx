"use client";
// ─────────────────────────────────────────────────────────────
// L'UNIVERS EN 2D (sans WebGL, économie de données, mouvement réduit)
// Même récit que la 3D, en Canvas 2D léger :
//  - Big Bang : les étoiles jaillissent du centre, avec une onde de choc
//  - Nébuleuses colorées qui suivent la couleur de l'ère
//  - Étoiles scintillantes en parallaxe, étoiles filantes de temps en temps
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef } from "react";
import { cosmos } from "@/lib/store";
import { eras } from "@/content/eras";
import { rng } from "@/lib/random";

const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);

export default function Cosmos2D({ still = false }: { still?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const r = rng(5);
    const mobile = innerWidth < 768;
    const stars = Array.from({ length: mobile ? 380 : 720 }, () => ({ x: r(), y: r(), z: r(), s: r(), hue: r() }));
    // Trois nébuleuses qui dérivent lentement
    const nebulae = [
      { x: 0.78, y: 0.28, r: 0.55, sp: 0.00004, ph: 0 },
      { x: 0.18, y: 0.72, r: 0.45, sp: 0.00006, ph: 2 },
      { x: 0.55, y: 0.95, r: 0.4, sp: 0.00005, ph: 4 },
    ];
    let color = hexToRgb(eras[1].color);
    let shooting: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShoot = performance.now() + 4000;
    let raf = 0;

    const resize = () => { const d = Math.min(2, devicePixelRatio); c.width = innerWidth * d; c.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    resize();

    const draw = (t: number) => {
      const st = cosmos.get();
      const W = innerWidth, H = innerHeight;
      color = mix(color, hexToRgb(eras[st.era]?.color ?? "#F5C26B"), still ? 1 : 0.03);
      const [cr, cg, cb] = color.map(Math.round);
      ctx.clearRect(0, 0, W, H);

      // Big Bang : progression de l'explosion (0 → 1 en 1,6 s)
      const since = st.bang ? (performance.now() - st.bang) / 1000 : still ? 99 : -1;
      const boom = since < 0 ? 0 : still ? 1 : 1 - Math.pow(1 - Math.min(1, since / 1.6), 3);

      // Nébuleuses
      ctx.globalCompositeOperation = "lighter";
      for (const n of nebulae) {
        const nx = (n.x + Math.sin(t * n.sp + n.ph) * 0.04) * W;
        const ny = (n.y + Math.cos(t * n.sp + n.ph) * 0.04) * H - st.progress * 120;
        const rad = n.r * Math.max(W, H) * (0.3 + 0.7 * boom);
        const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, rad);
        g.addColorStop(0, `rgba(${cr},${cg},${cb},0.16)`);
        g.addColorStop(0.5, `rgba(${cr},${cg},${cb},0.05)`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }

      // Étoiles (parallaxe au défilement et à la souris)
      for (const s of stars) {
        const par = st.progress * 400 * s.z;
        let x = s.x * W + st.mouse.x * 10 * s.z;
        let y = ((s.y * H - par) % H + H) % H;
        // pendant l'explosion, les étoiles partent du centre
        x = W / 2 + (x - W / 2) * boom;
        y = H / 2 + (y - H / 2) * boom;
        const tw = still ? 1 : 0.55 + 0.45 * Math.sin(t / 600 + s.s * 60);
        ctx.globalAlpha = (0.2 + s.z * 0.8) * tw * (since >= 0 || still ? 1 : 0);
        ctx.fillStyle = s.hue > 0.82 ? `rgb(${cr},${cg},${cb})` : s.hue > 0.7 ? "#FFF8E7" : "#C9CEDA";
        const rr = 0.35 + s.z * 1.3;
        ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill();
        if (s.z > 0.93) { ctx.globalAlpha *= 0.25; ctx.beginPath(); ctx.arc(x, y, rr * 4, 0, Math.PI * 2); ctx.fill(); }
      }
      ctx.globalAlpha = 1;

      // Onde de choc et éclat du Big Bang
      if (since >= 0 && since < 2.2 && !still) {
        const k = since / 2.2;
        ctx.strokeStyle = `rgba(255,248,231,${0.7 * (1 - k)})`;
        ctx.lineWidth = 2 + 6 * (1 - k);
        ctx.beginPath(); ctx.arc(W / 2, H / 2, k * Math.max(W, H) * 0.8, 0, Math.PI * 2); ctx.stroke();
        const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 300 * (1 - k) + 20);
        g.addColorStop(0, `rgba(255,248,231,${0.9 * (1 - k)})`); g.addColorStop(1, "rgba(245,194,107,0)");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }

      // Étoile filante de temps en temps
      if (!still) {
        if (!shooting && t > nextShoot && since > 3) {
          shooting = { x: r() * W * 0.7, y: r() * H * 0.4, vx: 9 + r() * 6, vy: 3 + r() * 3, life: 1 };
          nextShoot = t + 5000 + r() * 7000;
        }
        if (shooting) {
          const sh = shooting;
          const g = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 12, sh.y - sh.vy * 12);
          g.addColorStop(0, `rgba(255,255,255,${sh.life})`); g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = g; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.vx * 12, sh.y - sh.vy * 12); ctx.stroke();
          sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.018;
          if (sh.life <= 0) shooting = null;
        }
      }
      ctx.globalCompositeOperation = "source-over";
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const unsub = still ? cosmos.subscribe(() => requestAnimationFrame(draw)) : () => {};
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); unsub(); window.removeEventListener("resize", resize); };
  }, [still]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 h-full w-full" />;
}
