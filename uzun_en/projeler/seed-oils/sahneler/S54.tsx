// Sahne 54 — kapanış kartı; tek senkron öğe abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/45", kirp: [200, 260, 1100, 935] },
  { gorsel: "tam/52", kirp: [80, 130, 980, 805] },
  { gorsel: "tam/53", kirp: [330, 100, 1590, 1045] },
];

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 48px", fontFamily: INTER, fontWeight: 800,
        fontSize: 40, letterSpacing: 4, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S54;
