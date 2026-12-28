// Sahne 54 — kapanış kartı; tek senkron öğe: abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/52", kirp: [380, 180, 1420, 960] },
  { gorsel: "tam/53", kirp: [1060, 110, 1800, 665] },
  { gorsel: "tam/50", kirp: [200, 130, 1240, 910] },
];

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "14px 40px", fontFamily: INTER, fontWeight: 800,
        fontSize: 32, letterSpacing: 3, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S54;
