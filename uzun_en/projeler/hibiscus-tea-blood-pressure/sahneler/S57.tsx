import React from "react";
import { BolumKarti, INTER, RENK, kelimeZamani, pop } from "../kutuphane";
import type { SP } from "../kutuphane";

// Kapanış kartı + abone ol hapı
const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/54", kirp: [380, 225, 880, 600] },
        { gorsel: "tam/56", kirp: [300, 200, 1020, 740] },
        { gorsel: "tam/55", kirp: [1100, 240, 1700, 690] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 810, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 3 }}>SUBSCRIBE</div>
    </>
  );
};
export default S57;
