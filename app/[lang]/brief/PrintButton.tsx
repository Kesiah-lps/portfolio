"use client";
export default function PrintButton({ label }: { label: string }) {
  return <button type="button" onClick={() => window.print()} className="btn-ghost py-1.5 text-xs">🖨 {label}</button>;
}
