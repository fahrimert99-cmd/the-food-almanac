// Sahne 57 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Özet sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [80, 170, 1120, 950] },
  { gorsel: "tam/56", kirp: [300, 390, 1060, 960] },
  { gorsel: "tam/55", kirp: [100, 90, 1180, 900] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, background: RENK.mercan,
        color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800, fontSize: 34,
        letterSpacing: 3, boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S57;
