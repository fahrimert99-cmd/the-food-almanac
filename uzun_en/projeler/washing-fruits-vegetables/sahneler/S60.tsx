// Sahne 60 — kapanış kartı; "subscribe" kelimesinde tek küçük hap.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/57", kirp: [640, 360, 1660, 1125] },
        { gorsel: "tam/59", kirp: [390, 240, 1350, 960] },
        { gorsel: "tam/58", kirp: [560, 130, 1640, 940] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 820, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 3 }}>SUBSCRIBE</div>
    </>
  );
};

export default S60;
