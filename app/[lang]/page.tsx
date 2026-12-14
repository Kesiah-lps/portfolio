// ─────────────────────────────────────────────────────────────
// PAGE PRINCIPALE : le voyage, du Big Bang au Signal.
// Le contenu est rendu côté serveur (SEO, lecteurs d'écran, version 2D) ;
// la 3D et les animations s'ajoutent ensuite par-dessus.
// ─────────────────────────────────────────────────────────────
import type { Lang } from "@/content/types";
import { ui as UI_TEXT } from "@/content/ui";
import { eras } from "@/content/eras";
import { profile } from "@/content/profile";
import Cosmos from "@/components/cosmos/Cosmos";
import Intro from "@/components/ui/Intro";
import Hud from "@/components/ui/Hud";
import EraMap from "@/components/ui/EraMap";
import Thread from "@/components/ui/Thread";
import ScrollTracker from "@/components/ui/ScrollTracker";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Reveal from "@/components/ui/Reveal";
import Cursor from "@/components/ui/Cursor";
import Terminal from "@/components/ui/Terminal";
import EasterEggs from "@/components/ui/EasterEggs";
import Sound from "@/components/ui/Sound";
import Footer from "@/components/ui/Footer";
import EraHeader from "@/components/eras/EraHeader";
import EraDecor from "@/components/ui/EraDecor";
import Hero from "@/components/eras/Hero";
import About from "@/components/eras/About";
import Education from "@/components/eras/Education";
import Skills from "@/components/eras/Skills";
import Experience from "@/components/eras/Experience";
import Projects from "@/components/eras/Projects";
import Lab from "@/components/eras/Lab";
import Roadmap from "@/components/eras/Roadmap";
import Contact from "@/components/eras/Contact";

/** Une section d'ère générique (en-tête + contenu) */
function Era({ n, lang, subtitle, children }: { n: number; lang: Lang; subtitle?: string; children: React.ReactNode }) {
  const era = eras[n];
  return (
    <section id={era.id} data-era={n} aria-labelledby={`${era.id}-title`} className="relative overflow-x-clip py-16 md:py-32">
      <EraDecor n={n} color={era.color} />
      <div className="container-era relative">
        <EraHeader era={era} lang={lang} subtitle={subtitle} />
        {children}
      </div>
    </section>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = (await params) as { lang: Lang };
  const ui = UI_TEXT[lang];
  return (
    <>
      <a href="#main" className="sr-only z-[200] rounded bg-white px-3 py-2 text-space focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{ui.skipToContent}</a>
      <Cosmos />
      <Intro question={profile.singularity[lang]} skipLabel={ui.skipIntro} enterLabel={ui.enter} />
      <Hud lang={lang} ui={ui} />
      <EraMap lang={lang} />

      <main id="main" className="relative z-10">
        <Thread />
        <Hero lang={lang} ui={ui} />
        <About lang={lang} ui={ui} />
        <Education lang={lang} ui={ui} />
        <Era n={4} lang={lang}><Skills lang={lang} ui={ui} /></Era>
        <Era n={5} lang={lang}><Experience lang={lang} ui={ui} /></Era>
        <Era n={6} lang={lang}><Projects lang={lang} ui={ui} /></Era>
        <Era n={7} lang={lang}><Lab lang={lang} ui={ui} /></Era>
        <Era n={8} lang={lang} subtitle={lang === "fr" ? "L'univers continue de s'étendre : deux chantiers d'ici fin janvier 2027, puis un projet de recherche jusqu'en avril." : "The universe keeps expanding: two tracks by the end of January 2027, then a research project through April."}>
          <Roadmap lang={lang} ui={ui} />
        </Era>
        <Era n={9} lang={lang} subtitle={ui.signalTitle}><Contact lang={lang} ui={ui} /></Era>
      </main>
      <Footer lang={lang} ui={ui} />

      <ScrollTracker />
      <SmoothScroll />
      <Reveal />
      <Cursor />
      <Terminal lang={lang} />
      <EasterEggs />
      <Sound />
    </>
  );
}
