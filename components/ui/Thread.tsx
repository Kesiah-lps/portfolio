"use client";
// ─────────────────────────────────────────────────────────────
// LE FIL : un filament lumineux continu qui traverse tout le site.
// C'est à la fois un filament de la toile cosmique et une courbe de prix :
// sa forme vient d'une marche aléatoire à retour à la moyenne (processus
// d'Ornstein-Uhlenbeck), ramenée au centre à chaque jalon (nœud lumineux).
// Il se dessine au défilement et réagit légèrement à la souris.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import { cosmos } from "@/lib/store";
import { gaussian, rng } from "@/lib/random";
import { eras } from "@/content/eras";

type Geo = { d: string; h: number; w: number; nodes: { y: number; era: number; x: number }[]; branches: string[]; stops: { o: number; c: string }[] };

function buildPath(height: number, nodeYs: { y: number; era: number }[], mobile: boolean): Geo {
  const w = mobile ? 36 : 112;
  const cx = mobile ? 18 : 64;
  const n = gaussian(rng(13));
  const step = 14;
  let x = 0; // écart au centre
  const pts: [number, number][] = [];
  let ni = 0;
  for (let y = 0; y <= height; y += step) {
    while (ni < nodeYs.length - 1 && y > nodeYs[ni].y) ni++;
    const era = nodeYs[Math.max(0, ni - 1)]?.era ?? 1;
    // La volatilité augmente avec les ères : le fil « s'intensifie »
    const vol = (mobile ? 1.4 : 3.2) * (0.6 + era * 0.12);
    // Plus on approche d'un nœud, plus le retour au centre est fort
    const dist = Math.min(...nodeYs.map((nd) => Math.abs(nd.y - y)));
    const kappa = dist < 60 ? 0.35 : 0.04;
    x += -kappa * x + vol * n();
    const lim = mobile ? 12 : 40;
    x = Math.max(-lim, Math.min(lim, x));
    pts.push([cx + x, y]);
  }
  // Courbe lissée (Catmull-Rom → Bézier)
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
    const c1x = p1[0] - (p2[0] - p0[0]) / 6;
    d += ` S${c1x.toFixed(1)},${p1[1]} ${p1[0].toFixed(1)},${p1[1]}`;
  }
  // Ramifications : de courts filaments qui partent de chaque nœud
  const r = rng(29);
  const branches: string[] = [];
  nodeYs.forEach(({ y }) => {
    if (mobile) return;
    for (let k = 0; k < 2; k++) {
      const dir = k === 0 ? 1 : -1;
      const len = 40 + r() * 60;
      branches.push(`M${cx},${y} q${dir * len * 0.5},${len * 0.2} ${dir * len * 0.6},${len * (0.7 + r() * 0.5)}`);
    }
  });
  const stops = nodeYs.map((nd) => ({ o: Math.min(1, nd.y / height), c: eras[nd.era]?.color ?? "#F5C26B" }));
  return { d, h: height, w, nodes: nodeYs.map((nd) => ({ ...nd, x: cx })), branches, stops };
}

export default function Thread() {
  const [geo, setGeo] = useState<Geo | null>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Calcule la géométrie à partir de la position réelle des sections
  useEffect(() => {
    const main = wrapRef.current?.parentElement;
    if (!main) return;
    let t: ReturnType<typeof setTimeout>;
    const measure = () => {
      const mobile = window.innerWidth < 768;
      const sections = Array.from(main.querySelectorAll<HTMLElement>("[data-era]"));
      const top = main.getBoundingClientRect().top + window.scrollY;
      const nodeYs = sections.map((s) => {
        // Le nœud est aligné sur l'étiquette de l'ère (en haut du contenu de la section)
        const label = s.querySelector<HTMLElement>(".era-label");
        const ref = label ? label.getBoundingClientRect().top + 8 : s.getBoundingClientRect().top + 110;
        return { y: ref + window.scrollY - top, era: Number(s.dataset.era) };
      });
      setGeo(buildPath(main.scrollHeight, nodeYs, mobile));
    };
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(measure, 150); });
    ro.observe(main);
    measure();
    return () => { ro.disconnect(); clearTimeout(t); };
  }, []);

  // Dessin progressif au défilement + tête lumineuse + parallaxe souris
  useEffect(() => {
    if (!geo || !pathRef.current) return;
    const path = pathRef.current;
    const total = path.getTotalLength();
    let raf = 0;
    let lastLen = -1;
    let mx = 0;
    const draw = () => {
      raf = 0;
      const main = wrapRef.current?.parentElement;
      if (!main) return;
      const top = main.getBoundingClientRect().top;
      // Le Fil est dessiné jusqu'au milieu de l'écran
      const target = Math.max(0, Math.min(geo.h, window.innerHeight * 0.55 - top));
      const len = total * (target / geo.h);
      if (Math.abs(len - lastLen) > 0.5) {
        lastLen = len;
        const off = String(total - len);
        path.style.strokeDashoffset = off;
        if (glowRef.current) glowRef.current.style.strokeDashoffset = off;
        const p = path.getPointAtLength(len);
        headRef.current?.setAttribute("cx", String(p.x));
        headRef.current?.setAttribute("cy", String(p.y));
        // Les nœuds atteints s'allument
        wrapRef.current?.querySelectorAll<SVGCircleElement>(".thread-node").forEach((c) => {
          c.classList.toggle("lit", Number(c.dataset.y) <= target);
        });
      }
      const m = cosmos.get().mouse.x;
      mx += (m - mx) * 0.08;
      if (gRef.current) gRef.current.style.transform = `translateX(${(mx * 6).toFixed(2)}px)`;
    };
    path.style.strokeDasharray = `${total}`;
    if (glowRef.current) glowRef.current.style.strokeDasharray = `${total}`;
    const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", req, { passive: true });
    const unsub = cosmos.subscribe(req);
    return () => { window.removeEventListener("scroll", req); unsub(); cancelAnimationFrame(raf); };
  }, [geo]);

  return (
    <div ref={wrapRef} aria-hidden className="no-print pointer-events-none absolute left-0 top-0 z-0" style={{ width: geo?.w ?? 112, height: geo?.h ?? 0 }}>
      {geo && (
        <svg width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} className="overflow-visible">
          <defs>
            <linearGradient id="thread-grad" x1="0" y1="0" x2="0" y2={geo.h} gradientUnits="userSpaceOnUse">
              {geo.stops.map((s, i) => <stop key={i} offset={s.o} stopColor={s.c} />)}
            </linearGradient>
          </defs>
          <g ref={gRef}>
            {/* Trace fantôme : le chemin encore à parcourir */}
            <path d={geo.d} stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" fill="none" />
            {geo.branches.map((b, i) => <path key={i} d={b} stroke="url(#thread-grad)" strokeOpacity="0.25" strokeWidth="0.8" fill="none" />)}
            {/* Halo + trait principal */}
            <path ref={glowRef} d={geo.d} stroke="url(#thread-grad)" strokeOpacity="0.25" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path ref={pathRef} d={geo.d} stroke="url(#thread-grad)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            {/* Jalons : un nœud par ère */}
            {geo.nodes.map((nd) => (
              <g key={nd.era}>
                <circle className="thread-node [&.lit]:fill-white" data-y={nd.y} cx={nd.x} cy={nd.y} r="4" fill="#1C2130" stroke={eras[nd.era]?.color} strokeWidth="1.2" />
              </g>
            ))}
            <circle ref={headRef} cx={geo.nodes[0]?.x ?? 64} cy="0" r="3.5" fill="#fff" style={{ filter: "drop-shadow(0 0 6px var(--era)) drop-shadow(0 0 14px var(--era))" }} />
          </g>
        </svg>
      )}
    </div>
  );
}
