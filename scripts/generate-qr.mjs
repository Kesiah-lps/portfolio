// Génère public/qr-code.svg (et une version PNG haute résolution pour le CV papier)
// à partir de l'URL du site définie dans content/profile.ts.
// Lancé automatiquement avant chaque build (« prebuild »).
import { readFileSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";

const profile = readFileSync(new URL("../content/profile.ts", import.meta.url), "utf8");
const url = profile.match(/url:\s*"([^"]+)"/)?.[1] ?? "https://kesiah-lopes.vercel.app";

const opts = { errorCorrectionLevel: "M", margin: 1, color: { dark: "#07080D", light: "#FFFFFF" } };
writeFileSync(new URL("../public/qr-code.svg", import.meta.url), await QRCode.toString(url, { ...opts, type: "svg" }));
await QRCode.toFile(new URL("../public/qr-code.png", import.meta.url).pathname, url, { ...opts, width: 1024 });
console.log(`QR code généré pour ${url}`);
