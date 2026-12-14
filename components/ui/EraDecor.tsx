// Décor de fond propre à chaque ère : rappelle l'étape de la genèse de l'univers.
// Purement décoratif (aria-hidden), en SVG + CSS : visible même sans 3D.
type Props = { n: number; color: string };

export default function EraDecor({ n, color }: Props) {
  const common = "pointer-events-none absolute -right-24 top-6 h-[340px] w-[340px] opacity-[0.22] md:-right-10 md:top-10 md:h-[520px] md:w-[520px] md:opacity-30";
  const s = { stroke: color, fill: "none" } as const;
  let art: React.ReactNode = null;

  switch (n) {
    case 2: // Inflation : l'espace qui s'étend
      art = [0, 1, 2, 3].map((i) => (
        <circle key={i} cx="200" cy="200" r="40" {...s} strokeWidth="1" className="decor-expand" style={{ animationDelay: `${i * 1.5}s`, transformOrigin: "200px 200px" }} />
      ));
      break;
    case 3: // Premiers atomes : noyau et électrons
      art = (
        <>
          <circle cx="200" cy="200" r="10" fill={color} />
          {[0, 60, 120].map((r) => (
            <g key={r} transform={`rotate(${r} 200 200)`}>
              <ellipse cx="200" cy="200" rx="150" ry="52" {...s} strokeWidth="1" />
              <g className="decor-spin" style={{ transformOrigin: "200px 200px", animationDuration: `${8 + r / 20}s` }}>
                <circle cx="350" cy="200" r="5" fill="#fff" />
              </g>
            </g>
          ))}
        </>
      );
      break;
    case 4: // Premières étoiles : étoiles qui s'allument
      art = [[90, 110], [260, 70], [320, 220], [150, 260], [230, 330], [60, 330]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 14}L${x + 3} ${y - 3}L${x + 14} ${y}L${x + 3} ${y + 3}L${x} ${y + 14}L${x - 3} ${y + 3}L${x - 14} ${y}L${x - 3} ${y - 3}Z`} fill="#fff" className="decor-twinkle" style={{ animationDelay: `${i * 0.7}s` }} />
      ));
      break;
    case 5: // Galaxies : spirale
      art = (
        <g className="decor-spin" style={{ transformOrigin: "200px 200px", animationDuration: "80s" }}>
          {[0, 180].map((r) => (
            <path key={r} transform={`rotate(${r} 200 200)`} d="M200 200 C 240 170, 290 200, 280 250 C 270 310, 190 330, 140 290 C 80 240, 90 140, 160 100 C 230 60, 330 90, 360 170" {...s} strokeWidth="1.4" />
          ))}
          <circle cx="200" cy="200" r="16" fill={color} opacity="0.6" />
        </g>
      );
      break;
    case 6: // Systèmes planétaires : orbites
      art = (
        <>
          {[60, 110, 165].map((r) => <circle key={r} cx="200" cy="200" r={r} {...s} strokeWidth="1" strokeDasharray="2 6" />)}
          <circle cx="200" cy="200" r="18" fill={color} opacity="0.7" />
          {[60, 110, 165].map((r, i) => (
            <g key={r} className="decor-spin" style={{ transformOrigin: "200px 200px", animationDuration: `${14 + i * 10}s` }}>
              <circle cx={200 + r} cy="200" r={4 + i * 2} fill="#fff" />
            </g>
          ))}
        </>
      );
      break;
    case 7: // Laboratoire des lois : grille et onde
      art = (
        <>
          {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={40 + i * 40} y1="40" x2={40 + i * 40} y2="360" {...s} strokeWidth="0.5" />)}
          {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1="40" y1={40 + i * 40} x2="360" y2={40 + i * 40} {...s} strokeWidth="0.5" />)}
          <path d="M40 200 C 80 80, 120 80, 160 200 S 240 320, 280 200 S 340 100, 360 160" {...s} strokeWidth="2" className="decor-draw" />
        </>
      );
      break;
    case 8: // Expansion : tout s'éloigne de tout
      art = Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <g key={i}>
            <line x1="200" y1="200" x2={200 + Math.cos(a) * 180} y2={200 + Math.sin(a) * 180} {...s} strokeWidth="0.6" />
            <circle cx={200 + Math.cos(a) * 60} cy={200 + Math.sin(a) * 60} r="3" fill="#fff" className="decor-outward" style={{ ["--dx" as string]: `${Math.cos(a) * 110}px`, ["--dy" as string]: `${Math.sin(a) * 110}px`, animationDelay: `${(i % 4) * 0.8}s` }} />
          </g>
        );
      });
      break;
    case 9: // Le Signal : ondes radio
      art = [0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${200 - 40 - i * 45} ${200 - 40 - i * 45} A ${60 + i * 64} ${60 + i * 64} 0 0 1 ${200 + 40 + i * 45} ${200 - 40 - i * 45}`} {...s} strokeWidth="1.5" className="decor-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
      ));
      break;
  }
  if (!art) return null;
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={common}>
      {art}
    </svg>
  );
}
