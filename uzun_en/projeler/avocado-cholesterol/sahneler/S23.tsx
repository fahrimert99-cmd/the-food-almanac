// Sahne 23 — bölüm kartı: kontrollü besleme çalışması (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [320, 100, 1580, 1045] },
  { gorsel: "tam/26", kirp: [110, 220, 970, 865] },
  { gorsel: "tam/24", kirp: [650, 310, 1150, 685] },
];

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "bigger effects"), metin: "BIGGER EFFECTS?", renk: RENK.mercan },
    { bas: K(1, "tightly controlled"), metin: "TIGHTLY CONTROLLED", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 24 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 26px 10px 18px",
              fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: o.renk }} />{o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S23;
