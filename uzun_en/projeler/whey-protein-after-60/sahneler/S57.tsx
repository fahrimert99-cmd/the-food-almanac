// Sahne 57 — kapanış kartı: özet görselleri ve abone düğmesi.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [0, 120, 1200, 1020] },
  { gorsel: "tam/55", kirp: [300, 0, 1740, 1080] },
  { gorsel: "tam/51", kirp: [230, 480, 1010, 1065] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, background: RENK.mercan,
        borderRadius: 999, padding: "14px 40px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#fff",
        boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S57;
