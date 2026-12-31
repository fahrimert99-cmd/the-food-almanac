// Sahne 54 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/51", kirp: [720, 560, 1380, 1055] },
        { gorsel: "tam/53", kirp: [600, 280, 1300, 805] },
        { gorsel: "tam/52", kirp: [440, 130, 1000, 550] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 44px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 3 }}>SUBSCRIBE</div>
    </>
  );
};

export default S54;
