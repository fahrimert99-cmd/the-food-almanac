// Sahne 42 — bölüm kartı: laktoz ve seçenekler (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [80, 120, 1200, 960] },
  { gorsel: "tam/44", kirp: [260, 180, 1340, 990] },
  { gorsel: "tam/45", kirp: [960, 100, 1400, 500] },
];
const BELIRTI = [["gas", "GAS"], ["cramps", "CRAMPS"], ["loose stools", "LOOSE STOOLS"]];

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {BELIRTI.map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.4);
          return (
            <div key={metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>{metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S42;
