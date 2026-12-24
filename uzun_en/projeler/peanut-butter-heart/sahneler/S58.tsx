// Sahne 58 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 53, 55, 52 görsellerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [90, 190, 1170, 1000] },
  { gorsel: "tam/52", kirp: [320, 190, 1480, 1060] },
  { gorsel: "tam/55", kirp: [340, 120, 1540, 1020] },
];

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, opacity: al, background: RENK.mercan,
        color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800, fontSize: 34,
        letterSpacing: 4, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S58;
