// Sahne 41 — bölüm kartı: beş pratik nokta.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Kart görselleri: kaşıklar, su bardağı, buzdolabındaki kavanoz
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/42", kirp: [220, 250, 1140, 940] },
  { gorsel: "tam/46", kirp: [40, 100, 1160, 940] },
  { gorsel: "tam/53", kirp: [160, 180, 1100, 885] },
];
const NOKTALAR = ["how much", "water", "that timing", "who should", "storage"];

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 34 }}>
        {NOKTALAR.map((ifade, i) => {
          const [sc, al] = pop(t, K(1, ifade), 0.5);
          return (
            <div key={ifade} style={{ width: 80, height: 80, borderRadius: "50%", background: i % 2 ? RENK.koyuYesil : RENK.yesil,
              color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 40,
              transform: `scale(${sc})`, opacity: al, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{i + 1}</div>
          );
        })}
      </div>
    </>
  );
};

export default S41;
