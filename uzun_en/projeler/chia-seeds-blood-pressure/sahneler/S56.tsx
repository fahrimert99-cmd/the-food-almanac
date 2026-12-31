// Sahne 56 — kapanış kartı: tek küçük öğe, "abone ol" hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/04", kirp: [280, 60, 1560, 1020] },
  { gorsel: "tam/45", kirp: [320, 100, 1600, 1060] },
  { gorsel: "tam/55", kirp: [40, 80, 1240, 980] },
];

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, transform: `scale(${sc})`, opacity: al, background: RENK.mercan,
        borderRadius: 999, padding: "14px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#fff",
        boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S56;
