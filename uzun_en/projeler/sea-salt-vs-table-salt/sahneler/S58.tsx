// Sahne 58 — kapanış kartı: özet görselleri ve abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [1180, 300, 1740, 720] },
  { gorsel: "tam/56", kirp: [320, 200, 1280, 920] },
  { gorsel: "tam/57", kirp: [460, 260, 1460, 1010] },
];

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "18px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.24)" }}>
        SUBSCRIBE
      </div>
    </>
  );
};

export default S58;
