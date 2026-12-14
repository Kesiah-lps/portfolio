"use client";
// ─────────────────────────────────────────────────────────────
// L'UNIVERS EN 3D (React Three Fiber)
// Un seul nuage de particules raconte tout le voyage :
//  1. Singularité : toutes les particules sont au centre
//  2. Big Bang : explosion, puis une partie d'entre elles forme ton nom
//  3. Le nom se libère et devient le champ d'étoiles
//  4. Au fil des ères : la couleur change, l'univers se met en spirale (galaxies)
//     puis s'étend (Expansion). La souris exerce une légère « gravité ».
// Tous les calculs lourds sont faits dans le shader (GPU).
// ─────────────────────────────────────────────────────────────
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { cosmos } from "@/lib/store";
import { rng } from "@/lib/random";

// Palette (couleur A, couleur B) pour chaque ère
const PALETTE: [string, string][] = [
  ["#FFF8E7", "#F5C26B"], // 0 Singularité
  ["#FFF8E7", "#F5C26B"], // 1 Big Bang
  ["#F5C26B", "#E8A23A"], // 2 Inflation
  ["#F5C26B", "#6FB7FF"], // 3 Premiers atomes
  ["#6FB7FF", "#3A7BD5"], // 4 Premières étoiles
  ["#6FB7FF", "#8B5CF6"], // 5 Galaxies
  ["#8B5CF6", "#D946EF"], // 6 Systèmes planétaires
  ["#D946EF", "#8B5CF6"], // 7 Laboratoire
  ["#22D3EE", "#3A7BD5"], // 8 Expansion
  ["#22D3EE", "#FFF8E7"], // 9 Signal
];

const vertex = /* glsl */ `
  uniform float uTime, uExplode, uForm, uSpiral, uExpand, uPixelRatio, uSize, uTextShift, uAspect;
  uniform vec2 uMouse;
  attribute vec3 aField, aText, aSpiral;
  attribute float aSeed, aIsText;
  varying float vSeed, vText;

  void main() {
    // Explosion : du point central vers le champ d'étoiles
    vec3 p = aField * uExplode;
    // Formation du nom (seulement les particules « texte »)
    vec3 txt = aText + vec3(0.0, uTextShift, 0.0);
    p = mix(p, txt, uForm * aIsText);
    // Morphose en galaxie spirale, puis expansion
    p = mix(p, aSpiral, uSpiral * (1.0 - uForm));
    p.xy *= uExpand;
    // Lente dérive
    p.x += sin(uTime * 0.15 + aSeed * 40.0) * 0.08 * (1.0 - uForm);
    p.y += cos(uTime * 0.12 + aSeed * 30.0) * 0.08 * (1.0 - uForm);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // Gravité de la souris (dans le plan de l'écran)
    vec2 d = mv.xy - uMouse * vec2(-mv.z * 0.577 * uAspect, -mv.z * 0.577);
    float dist = length(d);
    mv.xy += normalize(d + 1e-4) * (1.0 - smoothstep(0.0, 1.8, dist)) * 0.35 * (1.0 - uForm);

    gl_Position = projectionMatrix * mv;
    float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + aSeed * 60.0);
    float size = uSize * (0.45 + aSeed) * twinkle * mix(1.0, 0.9, aIsText * uForm);
    gl_PointSize = clamp(size * uPixelRatio * (12.0 / -mv.z), 1.0, 28.0);
    vSeed = aSeed;
    vText = aIsText * uForm;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA, uColorB;
  uniform float uAlpha;
  varying float vSeed, vText;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, r);
    a *= a;
    vec3 col = mix(uColorA, uColorB, vSeed);
    col = mix(col, vec3(1.0, 0.97, 0.9), vText * 0.7);
    gl_FragColor = vec4(col, a * uAlpha * (0.55 + 0.45 * vSeed + vText * 0.4));
  }
`;

/** Échantillonne les pixels du titre (h1) pour obtenir les positions du nom */
function sampleName(budget: number, unitsPerPx: number, vw: number, vh: number): Float32Array | null {
  const words = Array.from(document.querySelectorAll<HTMLElement>("[data-name-word]"));
  if (!words.length) return null;
  const canvas = document.createElement("canvas");
  canvas.width = vw; canvas.height = vh;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "alphabetic";
  words.forEach((w) => {
    const r = w.getBoundingClientRect();
    const cs = getComputedStyle(w);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    // Ligne de base approximative : 80 % de la hauteur de la boîte
    ctx.fillText(w.textContent ?? "", r.left, r.top + r.height * 0.8);
  });
  const data = ctx.getImageData(0, 0, vw, vh).data;
  const pts: number[] = [];
  const step = Math.max(2, Math.round(Math.sqrt((vw * vh) / 90000)));
  for (let y = 0; y < vh; y += step) for (let x = 0; x < vw; x += step) if (data[(y * vw + x) * 4 + 3] > 140) pts.push(x, y);
  if (!pts.length) return null;
  // On garde au plus « budget » points, choisis au hasard
  const r = rng(3);
  const count = Math.min(budget, pts.length / 2);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const k = Math.floor(r() * (pts.length / 2)) * 2;
    out[i * 3] = (pts[k] - vw / 2) * unitsPerPx;
    out[i * 3 + 1] = -(pts[k + 1] - vh / 2) * unitsPerPx;
    out[i * 3 + 2] = (r() - 0.5) * 0.15;
  }
  return out;
}

function Particles({ count }: { count: number }) {
  const { size, camera } = useThree();
  const points = useRef<THREE.Points>(null);
  const textReady = useRef(false);
  const sampleScroll = useRef(0);

  const { geometry, material } = useMemo(() => {
    const r = rng(42);
    const field = new Float32Array(count * 3);
    const spiral = new Float32Array(count * 3);
    const text = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const isText = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Champ d'étoiles : coquille sphérique épaisse autour de la caméra
      const u = r() * 2 - 1, th = r() * Math.PI * 2, rad = 6 + Math.pow(r(), 0.6) * 26;
      const s = Math.sqrt(1 - u * u);
      field[i * 3] = rad * s * Math.cos(th) * 1.3;
      field[i * 3 + 1] = rad * s * Math.sin(th) * 0.9;
      field[i * 3 + 2] = rad * u * 0.6 - 10;
      // Galaxie spirale à 2 bras, vue légèrement de biais
      const arm = i % 2, t = Math.pow(r(), 0.7) * 3.2;
      const ang = t * 2.4 + arm * Math.PI + (r() - 0.5) * 0.5;
      const radius = 0.4 + t * 2.4 + (r() - 0.5) * 0.6;
      const gx = Math.cos(ang) * radius, gz = Math.sin(ang) * radius;
      spiral[i * 3] = gx * 1.2 + 2.5;
      spiral[i * 3 + 1] = gz * 0.42 + (r() - 0.5) * 0.25;
      spiral[i * 3 + 2] = gz * 0.6 - 6;
      text[i * 3] = field[i * 3]; text[i * 3 + 1] = field[i * 3 + 1]; text[i * 3 + 2] = field[i * 3 + 2];
      seed[i] = r();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aField", new THREE.BufferAttribute(field, 3));
    g.setAttribute("aSpiral", new THREE.BufferAttribute(spiral, 3));
    g.setAttribute("aText", new THREE.BufferAttribute(text, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    g.setAttribute("aIsText", new THREE.BufferAttribute(isText, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 100);
    const m = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 }, uExplode: { value: 0 }, uForm: { value: 0 }, uSpiral: { value: 0 }, uExpand: { value: 1 },
        uAspect: { value: 1.6 }, uPixelRatio: { value: 1 }, uSize: { value: 3.2 }, uTextShift: { value: 0 }, uMouse: { value: new THREE.Vector2() },
        uColorA: { value: new THREE.Color(PALETTE[0][0]) }, uColorB: { value: new THREE.Color(PALETTE[0][1]) }, uAlpha: { value: 1 },
      },
    });
    return { geometry: g, material: m };
  }, [count]);

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  // Positions du nom : calculées quand le titre est affiché et la police chargée
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const build = async () => {
      await document.fonts?.ready;
      const visibleH = 2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.z;
      const unitsPerPx = visibleH / size.height;
      const budget = Math.floor(count * 0.45);
      sampleScroll.current = window.scrollY;
      const pts = sampleName(budget, unitsPerPx, size.width, size.height);
      if (!pts) return;
      const text = geometry.getAttribute("aText") as THREE.BufferAttribute;
      const isText = geometry.getAttribute("aIsText") as THREE.BufferAttribute;
      const n = pts.length / 3;
      for (let i = 0; i < count; i++) {
        const on = i < n ? 1 : 0;
        (isText.array as Float32Array)[i] = on;
        if (on) { (text.array as Float32Array).set(pts.subarray(i * 3, i * 3 + 3), i * 3); }
      }
      text.needsUpdate = true; isText.needsUpdate = true;
      textReady.current = true;
    };
    build();
  }, [camera, count, geometry, size.width, size.height]);

  const colA = useMemo(() => new THREE.Color(), []);
  const colB = useMemo(() => new THREE.Color(), []);
  const smooth = useRef({ spiral: 0, expand: 1, rotY: 0, rotX: 0 });

  useFrame((state, dt) => {
    const s = cosmos.get();
    const u = material.uniforms;
    const t = state.clock.elapsedTime;
    u.uTime.value = t;
    u.uPixelRatio.value = state.gl.getPixelRatio();
    u.uAspect.value = state.size.width / state.size.height;
    u.uMouse.value.set(s.mouse.x, s.mouse.y);

    // Chronologie du Big Bang (en secondes depuis le déclenchement)
    const since = s.bang ? (performance.now() - s.bang) / 1000 : -1;
    const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    u.uExplode.value = since < 0 ? 0 : ease(since / 1.4);
    // Formation du nom : de 0,9 s à 2,4 s, tenue, puis libération entre 4,2 s et 6 s
    const form = since < 0 || !textReady.current ? 0 : since < 4.2 ? ease((since - 0.9) / 1.5) : 1 - ease((since - 4.2) / 1.8);
    u.uForm.value = form;
    // Le nom suit le défilement de la page pendant qu'il est formé
    const cam = state.camera as THREE.PerspectiveCamera;
    const unitsPerPx = (2 * Math.tan((cam.fov * Math.PI) / 360) * cam.position.z) / state.size.height;
    u.uTextShift.value = (window.scrollY - sampleScroll.current) * unitsPerPx;

    // Couleurs, spirale et expansion selon l'ère
    const [a, b] = PALETTE[s.era] ?? PALETTE[1];
    const k = Math.min(1, dt * 1.5);
    u.uColorA.value.lerp(colA.set(a), k);
    u.uColorB.value.lerp(colB.set(b), k);
    const targetSpiral = s.era === 5 ? 1 : s.era === 6 ? 0.55 : 0;
    const targetExpand = s.era >= 8 ? 1.35 + s.eraProgress * 0.4 : 1;
    const sm = smooth.current;
    sm.spiral += (targetSpiral - sm.spiral) * Math.min(1, dt * 1.2);
    sm.expand += (targetExpand - sm.expand) * Math.min(1, dt * 1.0);
    u.uSpiral.value = sm.spiral;
    u.uExpand.value = sm.expand;
    // Quand le nom est formé, l'univers reste immobile ; sinon il tourne doucement avec le défilement
    sm.rotY += ((1 - form) * s.progress * 0.9 - sm.rotY) * Math.min(1, dt * 2);
    sm.rotX += ((1 - form) * s.mouse.y * 0.05 - sm.rotX) * Math.min(1, dt * 2);
    if (points.current) {
      points.current.rotation.y = sm.rotY + t * 0.004 * (1 - form);
      points.current.rotation.x = sm.rotX;
    }
  });

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />;
}

export default function CosmosGL() {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const count = mobile ? 3800 : 9000;
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      aria-hidden
    >
      <Particles count={count} />
    </Canvas>
  );
}
