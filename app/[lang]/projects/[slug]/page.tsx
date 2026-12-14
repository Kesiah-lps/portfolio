// ─────────────────────────────────────────────────────────────
// FICHE PROJET : une page partageable par projet (/en/projects/monte-carlo-engine/)
// ─────────────────────────────────────────────────────────────
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/content/types";
import { ui as UI_TEXT } from "@/content/ui";
import { CATEGORY_COLOR, getProject, projects } from "@/content/projects";
import Visuals from "@/components/ui/Visuals";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.name, description: p.pitch[lang], alternates: { canonical: `/${lang}/projects/${slug}/` }, openGraph: { title: p.name, description: p.pitch[lang], images: ["/og.png"] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const p = getProject(slug);
  if (!p) notFound();
  const ui = UI_TEXT[lang];
  const i = projects.indexOf(p);
  const prev = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const color = CATEGORY_COLOR[p.category];

  return (
    <main id="main" className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full" style={{ background: `radial-gradient(circle, ${color}33, transparent 65%)` }} />
      <div className="relative mx-auto max-w-4xl px-5 py-10 md:py-16">
        <nav className="mb-12 flex items-center justify-between text-sm">
          <Link href={`/${lang}/#projects`} className="text-ink-dim hover:text-white">← {ui.backHome}</Link>
          <Link href={`/${lang === "fr" ? "en" : "fr"}/projects/${p.slug}/`} hrefLang={lang === "fr" ? "en" : "fr"} className="btn-ghost py-1.5 text-xs">{ui.switchTo}</Link>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.12em]" style={{ color }}>
          {ui.categories[p.category]}{p.featured ? ` · ★ ${ui.featured}` : ""}{p.status === "in-progress" ? ` · ${ui.inProgress}` : ""}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">{p.name}</h1>
        {!p.name.endsWith("?") && <p className="mt-5 max-w-2xl font-display text-2xl leading-snug text-ink">« {p.question[lang]} »</p>}
        <p className="mt-3 max-w-2xl text-lg text-ink-dim">{p.pitch[lang]}</p>
        <div className="mt-8 flex max-w-2xl items-baseline gap-5 rounded-2xl border p-5" style={{ borderColor: `${color}55`, background: `${color}0d` }}>
          <span className="shrink-0 font-display text-4xl font-semibold text-white">{p.keyResult.value}</span>
          <span className="text-ink">{p.keyResult.label[lang]}</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={p.github} className="btn-primary" target="_blank" rel="noopener noreferrer">{ui.github} ↗</a>
          {p.demoAnchor && <Link href={`/${lang}/#lab`} className="btn-ghost">{ui.tryDemo}</Link>}
        </div>

        {p.metrics && (
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {p.metrics.map((m) => (
              <div key={m.label.en} className="panel p-5">
                <dd className="font-display text-3xl font-semibold text-white">{m.value}</dd>
                <dt className="mt-1 text-sm text-ink-dim">{m.label[lang]}</dt>
              </div>
            ))}
          </dl>
        )}

        <section className="mt-14 grid gap-10 md:grid-cols-[180px_1fr]">
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">{ui.problem}</h2>
          <p className="text-lg leading-relaxed text-ink">{p.problem[lang]}</p>
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">{ui.approach}</h2>
          <ol className="space-y-3">
            {p.approach.map((a, k) => (
              <li key={a.en} className="flex gap-4 text-ink"><span className="font-mono text-sm" style={{ color }}>{String(k + 1).padStart(2, "0")}</span>{a[lang]}</li>
            ))}
          </ol>
          <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">{ui.results}</h2>
          <ul className="space-y-3">
            {p.results.map((r) => <li key={r.en} className="flex gap-3 text-ink"><span style={{ color }}>→</span>{r[lang]}</li>)}
          </ul>
        </section>

        {p.visuals && <div className="mt-14"><Visuals visuals={p.visuals} lang={lang} color={color} /></div>}

        {p.table && (
          <figure className="panel mt-14 overflow-x-auto p-6">
            <figcaption className="mb-4 text-sm text-ink-dim">{p.table.caption[lang]}</figcaption>
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead><tr className="border-b border-space-line">{p.table.head.map((h) => <th key={h.en} className="pb-2 font-mono text-xs font-normal text-ink-faint">{h[lang]}</th>)}</tr></thead>
              <tbody>
                {p.table.rows.map((row, r) => (
                  <tr key={r} className="border-b border-space-line/60 last:border-0">
                    {row.map((cell, c) => <td key={c} className={`py-3 ${c === 0 ? "text-white" : "font-mono text-ink"}`}>{typeof cell === "string" ? (lang === "en" ? cell.replace(/(\d) (\d{3})/g, "$1,$2").replace(/(\d),(\d) %/, "$1.$2%") : cell) : cell[lang]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            {p.table.note && <p className="mt-4 font-mono text-[11px] text-bang-gold">● {p.table.note[lang]}</p>}
          </figure>
        )}

        <div className="mt-14">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">{ui.stack}</h2>
          <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
        </div>

        <nav className="mt-20 grid gap-3 border-t border-space-line pt-8 sm:grid-cols-2">
          <Link href={`/${lang}/projects/${prev.slug}/`} className="panel p-4 hover:border-white/25"><span className="block text-xs text-ink-faint">← {ui.prev}</span><span className="text-white">{prev.name}</span></Link>
          <Link href={`/${lang}/projects/${next.slug}/`} className="panel p-4 text-right hover:border-white/25"><span className="block text-xs text-ink-faint">{ui.next} →</span><span className="text-white">{next.name}</span></Link>
        </nav>
      </div>
    </main>
  );
}
