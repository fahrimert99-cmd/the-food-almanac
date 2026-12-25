// Sahne 62 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/61", kirp: [560, 130, 1720, 1000] },
  { gorsel: "tam/59", kirp: [1110, 170, 1730, 635] },
  { gorsel: "tam/60", kirp: [360, 130, 1560, 1030] },
];

const S62: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "14px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 4, boxShadow: "0 8px 22px rgba(48,40,34,0.20)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S62;
