// Sahne 64 — kapanış kartı: abone ol.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S64: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/01", kirp: [30, 150, 1030, 900] },
        { gorsel: "tam/61", kirp: [330, 200, 1430, 1025] },
        { gorsel: "tam/62", kirp: [470, 140, 1550, 950] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 32, letterSpacing: 4 }}>SUBSCRIBE</div>
    </>
  );
};

export default S64;
