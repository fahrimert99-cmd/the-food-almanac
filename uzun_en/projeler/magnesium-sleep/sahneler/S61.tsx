// Sahne 61 — kapanış kartı; tek ek öğe: abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/56", kirp: [360, 130, 1360, 880] },
  { gorsel: "tam/59", kirp: [150, 130, 1270, 970] },
  { gorsel: "tam/60", kirp: [180, 280, 1100, 970] },
];

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S61;
