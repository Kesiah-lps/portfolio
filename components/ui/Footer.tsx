import Link from "next/link";
import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import type { UI } from "@/content/ui";

export default function Footer({ lang, ui }: { lang: Lang; ui: UI }) {
  return (
    <footer className="relative z-10 border-t border-space-line py-10">
      <div className="container-era flex flex-col gap-4 text-sm text-ink-faint md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.fullName}. {ui.footer}</p>
        <nav className="flex flex-wrap gap-4">
          <Link href={`/${lang}/brief/`} className="hover:text-white">⚡ {ui.recruiter}</Link>
          <a href={profile.github} className="hover:text-white">GitHub</a>
          <a href={profile.linkedin} className="hover:text-white">LinkedIn</a>
          <Link href={`/${lang === "fr" ? "en" : "fr"}/`} hrefLang={lang === "fr" ? "en" : "fr"} className="hover:text-white">{lang === "fr" ? "English" : "Français"}</Link>
        </nav>
      </div>
    </footer>
  );
}
