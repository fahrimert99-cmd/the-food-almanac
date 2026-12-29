// Sahne 59 — kapanış kartı + "subscribe" kelimesiyle gelen tek hap.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [80, 280, 1040, 1000] },
  { gorsel: "tam/57", kirp: [870, 200, 1670, 800] },
  { gorsel: "tam/58", kirp: [360, 270, 1360, 1020] },
];

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 46px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 5, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S59;
