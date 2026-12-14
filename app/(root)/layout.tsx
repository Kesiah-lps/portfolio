import "../globals.css";
import { site } from "@/content/profile";

// Layout de la page racine « / » : elle redirige simplement vers /en/ ou /fr/
export const metadata = { title: "Kesiah Lopes", metadataBase: new URL(site.url) };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
