"use client";
// Ambiance sonore optionnelle (désactivée par défaut) : un bourdonnement spatial
// généré en direct avec Web Audio, sans aucun fichier à télécharger.
import { useEffect, useRef } from "react";
import { useCosmos } from "@/lib/store";

export default function Sound() {
  const on = useCosmos((s) => s.sound);
  const era = useCosmos((s) => s.era);
  const ctx = useRef<{ ac: AudioContext; gain: GainNode; osc: OscillatorNode[]; filter: BiquadFilterNode } | null>(null);

  useEffect(() => {
    if (!on) {
      if (ctx.current) { const c = ctx.current; c.gain.gain.setTargetAtTime(0, c.ac.currentTime, 0.4); setTimeout(() => c.ac.suspend(), 1200); }
      return;
    }
    if (!ctx.current) {
      const ac = new AudioContext();
      const gain = ac.createGain(); gain.gain.value = 0;
      const filter = ac.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 400;
      const osc = [55, 82.4, 110.3].map((f, i) => {
        const o = ac.createOscillator(); o.type = i === 0 ? "sine" : "triangle"; o.frequency.value = f; o.detune.value = i * 4; o.connect(filter); o.start(); return o;
      });
      filter.connect(gain).connect(ac.destination);
      ctx.current = { ac, gain, osc, filter };
    }
    const c = ctx.current;
    c.ac.resume();
    c.gain.gain.setTargetAtTime(0.035, c.ac.currentTime, 0.8);
  }, [on]);

  // Le son s'ouvre légèrement au fil des ères
  useEffect(() => {
    const c = ctx.current;
    if (c) c.filter.frequency.setTargetAtTime(300 + era * 90, c.ac.currentTime, 1);
  }, [era]);

  return null;
}
