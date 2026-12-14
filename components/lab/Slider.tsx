"use client";
// Curseur accessible (input range natif) avec sa valeur affichée.
export default function Slider({ id, label, value, min, max, step, onChange, display }: {
  id: string; label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; display: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3 text-xs">
        <label htmlFor={id} className="text-ink-dim">{label}</label>
        <output htmlFor={id} className="font-mono text-white">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-space-line accent-[var(--era)]"
      />
    </div>
  );
}
