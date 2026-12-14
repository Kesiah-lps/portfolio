"use client";
// ÈRE 1 : LE BIG BANG (accueil)
// Le nom se forme à partir des particules (3D), puis le titre et les actions apparaissent.
// En moins de 10 secondes : qui, quoi, comment me contacter.
import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { useCosmos } from "@/lib/store";
import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";
import { scrollToId } from "@/lib/nav";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Hero({ lang, ui }: { lang: Lang; ui: UI }) {
  const bang = useCosmos((s) => s.bang);
  const gl = useCosmos((s) => s.gl);
  // name : le nom est visible · rest : le reste du contenu est visible
  const [show, setShow] = useState({ name: true, rest: true, letters: false });

  // Au montage : si l'intro est en cours, on cache le contenu (il est derrière l'écran noir)
  useIso(() => {
    if (!document.documentElement.classList.contains("no-intro")) setShow({ name: false, rest: false, letters: false });
  }, []);

  useEffect(() => {
    if (!bang || gl === null) return;
    const since = performance.now() - bang;
    if (since > 6000) { setShow({ name: true, rest: true, letters: false }); return; }
    // 3D : le nom apparaît quand les particules l'ont dessiné. 2D : lettres en cascade.
    const nameAt = gl ? 2300 : 500;
    const restAt = gl ? 2900 : 1300;
    const t1 = setTimeout(() => setShow((s) => ({ ...s, name: true, letters: !gl })), Math.max(0, nameAt - since));
    const t2 = setTimeout(() => setShow((s) => ({ ...s, rest: true })), Math.max(0, restAt - since));
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [bang, gl]);

  const fade = (on: boolean, delay = 0) => ({ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(14px)", transition: `opacity 1.1s ${delay}ms cubic-bezier(.16,1,.3,1), transform 1.1s ${delay}ms cubic-bezier(.16,1,.3,1)` });

  const word = (w: string, offset: number) => (
    <span data-name-word className="inline-block whitespace-nowrap">
      {show.letters
        ? w.split("").map((c, i) => (
            <span key={i} className="inline-block" style={{ animation: `letter-in 0.8s ${(offset + i) * 45}ms both cubic-bezier(.16,1,.3,1)` }}>{c}</span>
          ))
        : w}
    </span>
  );

  return (
    <section id="home" data-era="1" aria-labelledby="home-title" className="relative flex min-h-[100svh] items-center justify-center pb-20 pt-32 text-center">
      <style>{`@keyframes letter-in{from{opacity:0;transform:translateY(.4em) scale(.6);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}`}</style>
      <div className="container-era flex flex-col items-center md:!pl-10">
        <p className="era-label mb-6" style={fade(show.rest)}>
          {lang === "fr" ? "Ère 01 · Le Big Bang" : "Era 01 · The Big Bang"}
        </p>
        <h1 id="home-title" className="font-display text-[clamp(3rem,11vw,8.5rem)] font-semibold leading-[0.95] tracking-tight text-white outline-none" style={{ opacity: show.name ? 1 : 0, transition: "opacity 1.2s ease" }}>
          {word(profile.firstName, 0)} {word(profile.lastName, profile.firstName.length + 1)}
        </h1>
        <p className="mt-6 max-w-3xl font-display text-lg text-ink md:text-2xl" style={fade(show.rest)}>
          {profile.title[lang].split(" · ").map((part, i) => <span key={i} className="block">{part}</span>)}
        </p>
        <p className="mt-3 max-w-2xl text-base italic text-ink-dim md:text-lg" style={fade(show.rest, 120)}>
          {lang === "fr" ? `« ${profile.tagline.fr} »` : `“${profile.tagline.en}”`}
        </p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-up/30 bg-up/5 px-4 py-1.5 font-mono text-xs text-up" style={fade(show.rest, 200)}>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-up" aria-hidden />
          {ui.available} · {profile.availability[lang]}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3" style={fade(show.rest, 300)}>
          <button type="button" className="btn-primary" onClick={() => scrollToId("projects")}>{ui.viewProjects}</button>
          <a className="btn-ghost" href={profile.cv} download>{ui.downloadCv} ↓</a>
          <button type="button" className="btn-ghost" onClick={() => scrollToId("contact")}>{ui.contactMe}</button>
        </div>
        <Link href={`/${lang}/brief/`} className="mt-5 font-mono text-xs text-ink-faint underline-offset-4 hover:text-bang-gold hover:underline" style={fade(show.rest, 400)}>
          ⚡ {ui.recruiterLong}
        </Link>
      </div>
      <div aria-hidden className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint" style={fade(show.rest, 600)}>
        {ui.scroll}
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-[var(--era)] to-transparent" />
      </div>
    </section>
  );
}
