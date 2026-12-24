// Sahne 57 — kapanış kartı: abone ol düğmesi (tek senkron öğe).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [400, 165, 1520, 1005] },
  { gorsel: "tam/54", kirp: [0, 200, 1040, 980] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "20px 48px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S57;
