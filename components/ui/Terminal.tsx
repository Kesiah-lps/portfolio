"use client";
// Mini-terminal optionnel, façon Bloomberg / Unix. Ouverture : bouton >_ ou touche `
// Commandes : help, whoami, projects, skills, timeline, contact, cv, bigbang, blackhole, lang, clear, exit
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { constellations, skillName } from "@/content/skills";
import { eras } from "@/content/eras";
import { scrollToId } from "@/lib/nav";
import type { Lang } from "@/content/types";

type Line = { kind: "in" | "out" | "err"; text: string };

export default function Terminal({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const welcome: Line[] = [
    { kind: "out", text: `KL-OS v1.0 · ${fr ? "tapez" : "type"} 'help'` },
  ];
  const [lines, setLines] = useState<Line[]>(welcome);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const show = () => { lastFocus.current = document.activeElement as HTMLElement; setOpen(true); };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "`" && tag !== "INPUT" && tag !== "TEXTAREA") { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("open-terminal", show);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("open-terminal", show); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
    else lastFocus.current?.focus?.();
  }, [open]);

  useEffect(() => { bodyRef.current?.scrollTo(0, bodyRef.current.scrollHeight); }, [lines]);

  const go = (id: string) => { setOpen(false); setTimeout(() => scrollToId(id), 120); };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: Line[] = [{ kind: "in", text: raw }];
    const say = (text: string) => out.push({ kind: "out", text });
    switch (cmd.split(" ")[0]) {
      case "":
        break;
      case "help":
        say(fr
          ? "whoami · projects · skills · timeline · contact · cv · bigbang · lang fr|en · clear · exit"
          : "whoami · projects · skills · timeline · contact · cv · bigbang · lang fr|en · clear · exit");
        say(fr ? "Astuce : certaines commandes ne sont pas listées…" : "Tip: some commands are not listed…");
        break;
      case "whoami":
        say(`${profile.fullName}: ${profile.title[lang]}`);
        say(profile.tagline[lang]);
        say(profile.availability[lang]);
        break;
      case "projects":
        projects.forEach((p) => say(`${p.featured ? "★" : "·"} ${p.name}: ${p.pitch[lang]}`));
        say(fr ? "→ navigation vers les projets…" : "→ navigating to projects…");
        setTimeout(() => go("projects"), 900);
        break;
      case "skills":
        constellations.forEach((c) => say(`${c.name[lang]}: ${c.skills.map((s) => skillName(s.name, lang)).join(", ")}`));
        break;
      case "timeline":
        eras.forEach((e) => say(`${String(e.n).padStart(2, "0")} ${e.poetic[lang].padEnd(26, " ")} ${e.functional[lang]}`));
        break;
      case "contact":
        say(`email    ${profile.email}`);
        say(`linkedin ${profile.linkedin}`);
        say(`github   ${profile.github}`);
        setTimeout(() => go("contact"), 900);
        break;
      case "cv":
        say(fr ? "Téléchargement du CV…" : "Downloading CV…");
        window.open(profile.cv, "_blank");
        break;
      case "bigbang":
        setOpen(false);
        window.dispatchEvent(new Event("replay-intro"));
        break;
      case "blackhole":
        setOpen(false);
        window.dispatchEvent(new Event("blackhole"));
        break;
      case "lang": {
        const target = cmd.split(" ")[1];
        if (target === "fr" || target === "en") { try { localStorage.setItem("lang", target); } catch {} location.href = `/${target}/`; }
        else say("lang fr | lang en");
        break;
      }
      case "sudo":
        say(cmd.includes("hire") ? (fr ? "Permission accordée. Envoi du signal… 📡" : "Permission granted. Sending signal… 📡") : (fr ? "Bien essayé." : "Nice try."));
        if (cmd.includes("hire")) setTimeout(() => { location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Internship opportunity")}`; }, 900);
        break;
      case "sharpe":
        say(fr ? "Un Sharpe de 3 sur un backtest ? Combien de stratégies avez-vous testées ? (voir le Laboratoire)" : "A Sharpe of 3 in a backtest? How many strategies did you try? (see the Laboratory)");
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
        setOpen(false);
        break;
      default:
        out.push({ kind: "err", text: `${cmd}: ${fr ? "commande introuvable. Tapez 'help'." : "command not found. Type 'help'."}` });
    }
    setLines((l) => [...l, ...out]);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 p-4 backdrop-blur-sm sm:items-center" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-space-line bg-[#05070B] shadow-[0_0_80px_-20px_var(--era)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <div className="flex items-center gap-2 border-b border-space-line px-4 py-2 font-mono text-[11px] text-ink-faint">
          <span className="h-2.5 w-2.5 rounded-full bg-down/70" /><span className="h-2.5 w-2.5 rounded-full bg-bang-gold/70" /><span className="h-2.5 w-2.5 rounded-full bg-up/70" />
          <span className="ml-2">kesiah@universe: ~</span>
          <button type="button" className="ml-auto text-ink-dim hover:text-white" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </div>
        <div ref={bodyRef} className="h-72 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed" aria-live="polite">
          {lines.map((l, i) => (
            <div key={i} className={l.kind === "in" ? "text-white" : l.kind === "err" ? "text-down" : "text-ink-dim"}>
              {l.kind === "in" && <span className="text-[var(--era)]">❯ </span>}
              <span className="whitespace-pre-wrap">{l.text}</span>
            </div>
          ))}
          <form
            className="flex items-center"
            onSubmit={(e) => { e.preventDefault(); run(input); if (input.trim()) setHistory((h) => [input, ...h]); setInput(""); setHIdx(-1); }}
          >
            <span className="text-[var(--era)]">❯&nbsp;</span>
            <label htmlFor="term-input" className="sr-only">Command</label>
            <input
              id="term-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp") { e.preventDefault(); const i = Math.min(hIdx + 1, history.length - 1); if (history[i]) { setHIdx(i); setInput(history[i]); } }
                if (e.key === "ArrowDown") { e.preventDefault(); const i = hIdx - 1; setHIdx(Math.max(-1, i)); setInput(i >= 0 ? history[i] : ""); }
              }}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-white caret-[var(--era)] outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
