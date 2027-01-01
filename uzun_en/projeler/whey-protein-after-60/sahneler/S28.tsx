// Sahne 28 — bölüm kartı: "Scoop versus food" (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/29", kirp: [150, 320, 870, 860] },
  { gorsel: "tam/31", kirp: [60, 150, 1100, 930] },
  { gorsel: "tam/32", kirp: [390, 80, 1570, 965] },
];

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "a scoop"), metin: "SCOOP OF POWDER", renk: RENK.altin },
    { bas: K(1, "your kitchen"), metin: "YOUR KITCHEN", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {ogeler.map((o, i) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <React.Fragment key={o.metin}>
              {i > 0 && <span style={{ opacity: al, fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.gri }}>VS</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
                border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
                fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>{o.metin}</div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S28;
