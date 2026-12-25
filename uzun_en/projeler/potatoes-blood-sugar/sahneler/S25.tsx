// Sahne 25 — bölüm kartı PART 4: tabakta patatesin eşlikçileri.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/32", kirp: [300, 380, 1100, 980] },
  { gorsel: "tam/28", kirp: [800, 380, 1680, 1040] },
  { gorsel: "tam/31", kirp: [100, 270, 1180, 1080] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "eaten alone"), 0.5);
  const [sc2, al2] = pop(t, K(2, "change the picture"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {[["RARELY ALONE", sc, al, RENK.altin], ["WHAT COMES WITH IT", sc2, al2, RENK.koyuYesil]].map(([m, k, a, r]) => (
          <div key={m as string} style={{ transform: `scale(${k})`, opacity: a as number, background: RENK.kagitAcik,
            border: `3px solid ${r}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
            fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>{m as string}</div>
        ))}
      </div>
    </>
  );
};

export default S25;
