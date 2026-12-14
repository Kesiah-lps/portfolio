"use client";
// ÈRE 0 : LA SINGULARITÉ
// Écran noir, un point qui pulse, une question. Un clic, un scroll ou une touche
// déclenche le Big Bang. Bouton « Passer » visible dès la première seconde.
// Les visiteurs qui reviennent ont une intro raccourcie (mémorisée).
import { useCallback, useEffect, useRef, useState } from "react";
import { cosmos } from "@/lib/store";
import { storage } from "@/lib/hooks";

type Props = { question: string; skipLabel: string; enterLabel: string };

export default function Intro({ question, skipLabel, enterLabel }: Props) {
  // phase : wait (point qui pulse) → flash (explosion) → gone
  const [phase, setPhase] = useState<"wait" | "flash" | "gone">("wait");
  const [typed, setTyped] = useState("");
  const fired = useRef(false);

  const bigBang = useCallback((instant = false) => {
    if (fired.current) return;
    fired.current = true;
    storage.set("visited", "1");
    cosmos.set({ bang: performance.now() });
    document.body.classList.remove("intro-lock");
    if (instant) {
      setPhase("gone");
      cosmos.set({ introDone: true });
      return;
    }
    setPhase("flash");
    setTimeout(() => { setPhase("gone"); cosmos.set({ introDone: true }); }, 1300);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    // Lien direct vers une section, ou JS désactivé : pas d'intro
    if (html.classList.contains("no-intro")) {
      fired.current = true;
      setPhase("gone");
      cosmos.set({ introDone: true, bang: performance.now() - 10000 });
      return;
    }
    document.body.classList.add("intro-lock");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const returning = storage.get("visited") === "1";

    // La question s'écrit lettre par lettre
    let i = 0;
    const typer = setInterval(() => { i++; setTyped(question.slice(0, i)); if (i >= question.length) clearInterval(typer); }, reduced ? 0 : 45);

    // Visiteur qui revient : Big Bang automatique et rapide
    const auto = returning ? setTimeout(() => bigBang(reduced), 900) : undefined;

    const trigger = () => bigBang(reduced);
    const onKey = (e: KeyboardEvent) => { if (["Enter", " ", "ArrowDown", "PageDown"].includes(e.key)) { e.preventDefault(); trigger(); } };
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY; };
    const onTouchMove = (e: TouchEvent) => { if (Math.abs(e.touches[0].clientY - touchY) > 20) trigger(); };
    window.addEventListener("wheel", trigger, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    // Relancer l'intro (commande « bigbang » du terminal, ère 0 de la mini-carte)
    const replay = () => {
      fired.current = false;
      window.scrollTo({ top: 0 });
      document.body.classList.add("intro-lock");
      cosmos.set({ bang: 0, introDone: false });
      setPhase("wait");
      setTyped(question);
    };
    window.addEventListener("replay-intro", replay);

    return () => {
      clearInterval(typer);
      if (auto) clearTimeout(auto);
      window.removeEventListener("wheel", trigger);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("replay-intro", replay);
      document.body.classList.remove("intro-lock");
    };
  }, [bigBang, question]);

  if (phase === "gone") return null;

  return (
    <div
      className={`intro fixed inset-0 z-[90] flex items-center justify-center bg-space-deep transition-opacity duration-700 ${phase === "flash" ? "pointer-events-none opacity-0 delay-500" : "opacity-100"}`}
      onClick={() => bigBang()}
      role="dialog"
      aria-label={question}
    >
      {/* Le flash du Big Bang */}
      <div
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bang-white transition-all duration-[900ms] ease-out ${phase === "flash" ? "scale-[300] opacity-0" : "scale-100 opacity-0"}`}
      />
      <div className="flex flex-col items-center gap-10 px-6 text-center">
        <span aria-hidden className={`singularity-point block h-2.5 w-2.5 rounded-full bg-bang-white ${phase === "flash" ? "opacity-0" : ""}`} />
        <p className="min-h-[2.5em] max-w-xl font-display text-2xl font-light tracking-tight text-white md:text-4xl" aria-live="polite">
          {typed}
          <span aria-hidden className="ml-1 inline-block w-[0.5ch] animate-pulse text-bang-gold">▍</span>
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">{enterLabel}</p>
      </div>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); bigBang(true); }}
        className="btn-ghost absolute right-5 top-5 text-xs"
      >
        {skipLabel} →
      </button>
    </div>
  );
}
