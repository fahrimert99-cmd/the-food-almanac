// Sahne 60 — kapanış kartı: abone ol.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER = [
  { gorsel: "tam/57", kirp: [220, 150, 1340, 990] as [number, number, number, number] },
  { gorsel: "tam/59", kirp: [520, 270, 1480, 990] as [number, number, number, number] },
];

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 40px", fontFamily: INTER, fontWeight: 800,
        fontSize: 32, letterSpacing: 3 }}>SUBSCRIBE</div>
    </>
  );
};

export default S60;
