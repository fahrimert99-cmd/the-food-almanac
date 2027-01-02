// Sahne 46 — bölüm kartı: "Enjoy it, sensibly" (PART 6).
import React from "react";
import { ANTON, BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/47", kirp: [130, 260, 930, 860] },
  { gorsel: "tam/48", kirp: [300, 340, 1100, 940] },
  { gorsel: "tam/50", kirp: [260, 340, 1060, 940] },
];

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t4 = K(1, "four"), tBir = K(1, "the one in");
  const [sy, ay] = pop(t, K(1, "fruit bowl"), 0.5);
  const [, vurgu] = pop(t, tBir, 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", alignItems: "center", gap: 18 }}>
        {[1, 2, 3, 4].map((n) => {
          const [sc, al] = pop(t, t4 + (n - 1) * 0.15, 0.45);
          const dolu = n === 1 && vurgu > 0.5;
          return (
            <div key={n} style={{ width: 70, height: 70, borderRadius: "50%", transform: `scale(${sc})`, opacity: al,
              background: dolu ? RENK.koyuYesil : RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, display: "flex",
              alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 36, color: dolu ? "#fff" : RENK.koyuYesil }}>{n}</div>
          );
        })}
        <div style={{ marginLeft: 14, transform: `scale(${sy})`, transformOrigin: "0% 50%", opacity: ay, fontFamily: INTER,
          fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert, whiteSpace: "nowrap" }}>YOUR FRUIT BOWL</div>
      </div>
    </>
  );
};

export default S46;
