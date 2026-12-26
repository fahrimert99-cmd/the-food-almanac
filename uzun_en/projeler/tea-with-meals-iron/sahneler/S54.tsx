// Sahne 54 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Videonun kusursuz 4:3 kırpımları
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [480, 130, 1720, 1060] },
  { gorsel: "tam/51", kirp: [200, 120, 1400, 1020] },
  { gorsel: "tam/53", kirp: [820, 130, 1820, 880] },
];

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, transform: `scale(${sc})`, opacity: al, background: RENK.mercan,
        color: "#fff", borderRadius: 999, padding: "16px 42px", fontFamily: INTER, fontWeight: 800, fontSize: 36, letterSpacing: 3,
        boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S54;
