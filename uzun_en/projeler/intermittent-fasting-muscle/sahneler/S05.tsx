// Sahne 5 — bölüm kartı: mesele ne yediğin değil, ne zaman yediğin.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/09", kirp: [480, 100, 1480, 850] },
  { gorsel: "tam/07", kirp: [200, 230, 920, 770] },
  { gorsel: "tam/06", kirp: [240, 690, 720, 1050] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "when you eat"), 0.5);
  const [s2, a2] = pop(t, K(0, "what you eat"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 24, alignItems: "center" }}>
        <div style={{ transform: `scale(${s1})`, opacity: a1 }}><Hap metin="WHEN YOU EAT" renk={RENK.yesil} boyut={32} /></div>
        <div style={{ transform: `scale(${s2 * 0.86})`, opacity: a2 * 0.7 }}><Hap metin="WHAT YOU EAT" renk={RENK.gri} boyut={32} /></div>
      </div>
    </>
  );
};

export default S05;
