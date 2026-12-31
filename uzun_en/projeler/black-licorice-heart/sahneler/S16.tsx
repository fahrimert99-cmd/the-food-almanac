// Sahne 16 — bölüm kartı: çalışmalar ne buldu (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/17", kirp: [420, 250, 1480, 1045] },
  { gorsel: "tam/11", kirp: [60, 130, 1300, 1060] },
];

const OGELER = [
  { ifade: "planned studies", metin: "PLANNED STUDIES", renk: RENK.koyuYesil },
  { ifade: "pooled data", metin: "POOLED DATA", renk: RENK.altin },
];

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {OGELER.map((o) => {
          const [sc, al] = pop(t, K(0, o.ifade), 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 26px 10px 18px",
              fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep, whiteSpace: "nowrap" }}>
              <span style={{ width: 18, height: 18, borderRadius: "50%", background: o.renk }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S16;
