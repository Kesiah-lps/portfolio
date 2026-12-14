// ─────────────────────────────────────────────────────────────
// MODE « RECRUTEUR PRESSÉ » : tout l'essentiel sur une page,
// sans animation, imprimable, avec le CV en PDF.
// ─────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import Link from "next/link";
import type { Lang } from "@/content/types";
import { ui as UI_TEXT } from "@/content/ui";
import { profile } from "@/content/profile";
import { education, experiences } from "@/content/career";
import { projects } from "@/content/projects";
import { constellations, skillName } from "@/content/skills";
import { finalMission, tracks } from "@/content/roadmap";
import PrintButton from "./PrintButton";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: UI_TEXT[lang].briefTitle, alternates: { canonical: `/${lang}/brief/` } };
}

export default async function Brief({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const ui = UI_TEXT[lang];
  const fr = lang === "fr";
  const H = ({ children }: { children: React.ReactNode }) => <h2 className="mb-3 mt-10 border-b border-space-line pb-2 font-mono text-xs uppercase tracking-[0.12em] text-bang-gold print:text-black">{children}</h2>;
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 py-10 print:py-0">
      <nav className="no-print mb-10 flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href={`/${lang}/`} className="text-ink-dim hover:text-white">← {ui.fullExperience}</Link>
        <div className="flex gap-2">
          <Link href={`/${fr ? "en" : "fr"}/brief/`} hrefLang={fr ? "en" : "fr"} className="btn-ghost py-1.5 text-xs">{ui.switchTo}</Link>
          <PrintButton label={ui.print} />
        </div>
      </nav>

      <header>
        <h1 className="font-display text-4xl font-semibold text-white print:text-black md:text-5xl">{profile.fullName}</h1>
        <p className="mt-2 text-lg text-ink print:text-black">{profile.title[lang]}</p>
        <p className="mt-1 font-medium text-up print:text-black">{profile.availability[lang]}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <a href={profile.cv} download className="btn-primary">{ui.downloadCv} (PDF)</a>
          <a href={`mailto:${profile.email}`} className="btn-ghost">{profile.email}</a>
          <a href={profile.linkedin} className="btn-ghost">LinkedIn</a>
          <a href={profile.github} className="btn-ghost">GitHub</a>
        </div>
      </header>

      <H>{fr ? "En bref" : "Summary"}</H>
      <p className="text-ink print:text-black">{profile.bigBang[lang][1]}</p>

      <H>{fr ? "Projets" : "Projects"}</H>
      <ul className="space-y-4">
        {projects.map((p) => (
          <li key={p.slug}>
            <p className="font-semibold text-white print:text-black">
              <Link href={`/${lang}/projects/${p.slug}/`} className="link">{p.name}</Link>
              {p.featured && <span className="ml-2 text-xs text-bang-gold">★ {ui.featured}</span>}
              {p.status === "in-progress" && <span className="ml-2 text-xs text-signal">{ui.inProgress}</span>}
            </p>
            <p className="text-sm text-ink-dim print:text-black">{p.question[lang]} <span className="text-white print:text-black">{p.keyResult.value}</span> {p.keyResult.label[lang]}.</p>
            <p className="font-mono text-xs text-ink-faint">{p.stack.join(" · ")}</p>
          </li>
        ))}
      </ul>

      <H>{fr ? "Expérience" : "Experience"}</H>
      <ul className="space-y-3">
        {experiences.map((e) => (
          <li key={e.id}>
            <p className="font-semibold text-white print:text-black">{e.role[lang]} · {e.company}, {e.place} <span className="font-normal text-ink-faint">· {e.dates[lang]}</span></p>
            <p className="text-sm text-ink-dim print:text-black">{e.missions.map((m) => m[lang]).join(" · ")}</p>
          </li>
        ))}
      </ul>

      <H>{fr ? "Formation" : "Education"}</H>
      <ul className="space-y-2">
        {education.map((e) => (
          <li key={e.school}><span className="font-semibold text-white print:text-black">{e.school}</span> <span className="text-ink-dim print:text-black">· {e.degree[lang]} · {e.dates[lang]}</span></li>
        ))}
      </ul>

      <H>{fr ? "Compétences" : "Skills"}</H>
      <ul className="space-y-1 text-sm">
        {constellations.map((c) => (
          <li key={c.id}><span className="text-white print:text-black">{c.name[lang]}{fr ? " :" : ":"}</span> <span className="text-ink-dim print:text-black">{c.skills.map((s) => skillName(s.name, lang)).join(", ")}</span></li>
        ))}
        <li><span className="text-white print:text-black">{fr ? "Langues parlées :" : "Spoken languages:"}</span> <span className="text-ink-dim print:text-black">{profile.languages.map((l) => `${l.name[lang]} (${l.level[lang]})`).join(", ")}</span></li>
      </ul>

      <H>{fr ? "Roadmap" : "Roadmap"}</H>
      <ul className="list-inside list-disc text-sm text-ink-dim print:text-black">
        {tracks.map((tr) => <li key={tr.id}><span className="text-white print:text-black">{tr.title[lang]}</span> : {tr.why[lang]}</li>)}
        <li><span className="text-white print:text-black">★ {finalMission.title[lang]}</span></li>
      </ul>
    </main>
  );
}
