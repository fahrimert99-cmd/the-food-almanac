// Sahne 36 — bölüm kartı: "Form changes things" (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [60, 310, 760, 835] },
  { gorsel: "tam/40", kirp: [800, 140, 1840, 920] },
  { gorsel: "tam/42", kirp: [240, 135, 1680, 1215] },
];
const ISLEMLER = [
  { ifade: "squeezing", metin: "SQUEEZE", renk: RENK.altin },
  { ifade: "mashing", metin: "MASH", renk: RENK.mercan },
  { ifade: "ripen", metin: "RIPEN", renk: RENK.yesil },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 22 }}>
        {ISLEMLER.map((o) => {
          const [sc, al] = pop(t, K(0, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${o.renk}`,
              borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.murekkep }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S36;
