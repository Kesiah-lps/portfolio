"use client";
// ÈRE 9 : LE SIGNAL (contact)
// « Envoyer un signal dans l'espace » : le Fil se termine en émettant une onde.
// Aucun serveur : le formulaire prépare un e-mail dans la messagerie du visiteur.
import { useState } from "react";
import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";

export default function Contact({ lang, ui }: { lang: Lang; ui: UI }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = lang === "fr" ? `Signal reçu de ${name || "l'espace"}` : `Signal from ${name || "outer space"}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  };
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
      <div data-reveal>
        <p className="text-lg leading-relaxed text-ink-dim">{ui.signalText}</p>
        {/* L'onde émise vers le visiteur */}
        <div aria-hidden className="relative my-10 flex h-40 items-center justify-center">
          {[0, 1.2, 2.4].map((d) => (
            <span key={d} className="signal-wave absolute h-20 w-20 rounded-full border border-signal" style={{ animationDelay: `${d}s` }} />
          ))}
          <span className="h-3 w-3 rounded-full bg-signal shadow-[0_0_24px_6px_rgba(34,211,238,0.7)]" />
        </div>
        <ul className="space-y-3">
          <li><a className="group flex items-center gap-3 text-lg text-white" href={`mailto:${profile.email}`}><span className="font-mono text-xs text-signal">EMAIL</span><span className="link">{profile.email}</span></a></li>
          <li><a className="group flex items-center gap-3 text-lg text-white" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span className="font-mono text-xs text-signal">LINKEDIN</span><span className="link">linkedin.com/in/kesiah-lopes ↗</span></a></li>
          <li><a className="group flex items-center gap-3 text-lg text-white" href={profile.github} target="_blank" rel="noopener noreferrer"><span className="font-mono text-xs text-signal">GITHUB</span><span className="link">github.com/Kesiah-lps ↗</span></a></li>
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a href={profile.cv} download className="btn-primary">{ui.downloadCv} ↓</a>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr-code.svg" alt={ui.qr} width={88} height={88} className="rounded-lg bg-white p-1.5" loading="lazy" />
        </div>
      </div>

      <form onSubmit={send} className="panel h-fit space-y-4 p-6" data-reveal>
        <div>
          <label htmlFor="c-name" className="mb-1 block text-sm text-ink-dim">{ui.yourName}</label>
          <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="w-full rounded-xl border border-space-line bg-space px-4 py-3 text-white outline-none focus:border-signal" />
        </div>
        <div>
          <label htmlFor="c-msg" className="mb-1 block text-sm text-ink-dim">{ui.yourMessage}</label>
          <textarea id="c-msg" value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} required className="w-full resize-y rounded-xl border border-space-line bg-space px-4 py-3 text-white outline-none focus:border-signal" />
        </div>
        <button type="submit" className="btn w-full bg-signal text-space hover:bg-white">📡 {ui.send}</button>
        <p className="text-center text-xs text-ink-faint">{ui.sendNote}</p>
      </form>
    </div>
  );
}
