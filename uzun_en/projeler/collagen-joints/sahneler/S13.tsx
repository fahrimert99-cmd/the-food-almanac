// Sahne 13 — bölüm kartı: kolajen mi, sahte toz mu?
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/14", kirp: [160, 300, 880, 840] },
  { gorsel: "tam/16", kirp: [400, 180, 1400, 930] },
  { gorsel: "tam/15", kirp: [150, 110, 1190, 890] },
];

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "collagen"), metin: "COLLAGEN", renk: RENK.koyuYesil },
    { bas: K(1, "dummy powder"), metin: "DUMMY POWDER", renk: RENK.gri },
  ];
  const [sv, av] = pop(t, K(1, "less than"), 0.45);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {ogeler.map((o, i) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <React.Fragment key={o.metin}>
              {i > 0 && <span style={{ transform: `scale(${sv})`, opacity: av, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.gri }}>VS</span>}
              <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${o.renk}`,
                borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep,
                boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export default S13;
