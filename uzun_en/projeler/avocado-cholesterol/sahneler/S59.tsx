// Sahne 59 — kapanış kartı + abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/56", kirp: [120, 240, 960, 870] },
        { gorsel: "tam/57", kirp: [100, 340, 1040, 1045] },
        { gorsel: "tam/58", kirp: [430, 180, 1190, 750] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 4 }}>SUBSCRIBE</div>
    </>
  );
};

export default S59;
