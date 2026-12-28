// Sahne 25 — bölüm kartı: kalsiyum, demir ve diğerleri (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [420, 300, 1140, 840] },
  { gorsel: "tam/29", kirp: [150, 420, 950, 1020] },
  { gorsel: "tam/28", kirp: [80, 235, 1080, 985] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {([["calcium", "CALCIUM"], ["iron", "IRON"]] as const).map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(1, ifade), 0.5);
          return (
            <div key={metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
              borderRadius: 999, padding: "10px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2,
              color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S25;
