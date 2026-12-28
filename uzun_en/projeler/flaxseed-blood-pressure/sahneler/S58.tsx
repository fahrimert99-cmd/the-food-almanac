// Sahne 58 — Kapanış kartı: bölüm görselleri + "subscribe" sözüyle beliren tek abone hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [420, 420, 1120, 945] },
  { gorsel: "tam/57", kirp: [790, 610, 1190, 910] },
  { gorsel: "tam/56", kirp: [540, 540, 1180, 1020] },
];

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "18px 46px", fontFamily: INTER, fontWeight: 800,
        fontSize: 40, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S58;
