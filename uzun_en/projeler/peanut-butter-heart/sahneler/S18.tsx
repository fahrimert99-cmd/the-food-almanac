// Sahne 18 — bölüm kartı: neden öğütmek fark yaratsın? Üç olasılık, hiçbiri kesin değil.
import React from "react";
import { ANTON, BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [70, 110, 1110, 890] },
  { gorsel: "tam/20", kirp: [280, 120, 1240, 840] },
  { gorsel: "tam/21", kirp: [830, 260, 1730, 935] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(1, "few possible");
  const [sn, an] = pop(t, K(1, "none"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", alignItems: "center", gap: 20 }}>
        {[0, 1, 2].map((i) => {
          const [sc, al] = pop(t, tAz + i * 0.25, 0.45);
          return (
            <div key={i} style={{ width: 74, height: 74, borderRadius: "50%", background: RENK.koyuYesil, color: "#fff", opacity: al,
              transform: `scale(${sc})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40 }}>?</div>
          );
        })}
        <div style={{ marginLeft: 16, opacity: an, transform: `scale(${sn})`, border: `4px solid ${RENK.mercan}`, borderRadius: 999,
          padding: "12px 30px", background: RENK.kagitAcik, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
          color: RENK.mercan, whiteSpace: "nowrap" }}>NONE SETTLED</div>
      </div>
    </>
  );
};

export default S18;
