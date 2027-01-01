// Sahne 61 — kapanış kartı: abone ol çağrısı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/58", kirp: [180, 120, 1300, 960] },
  { gorsel: "tam/59", kirp: [420, 130, 1540, 970] },
  { gorsel: "tam/60", kirp: [160, 130, 1280, 970] },
];

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 3, boxShadow: "0 8px 22px rgba(48,40,34,0.18)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S61;
