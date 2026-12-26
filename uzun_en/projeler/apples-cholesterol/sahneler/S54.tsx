// Sahne 54 — kapanış kartı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.6);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/45", kirp: [310, 270, 690, 555] },
        { gorsel: "tam/53", kirp: [740, 545, 1300, 965] },
        { gorsel: "tam/49", kirp: [600, 230, 1040, 560] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "16px 40px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 2, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
        SUBSCRIBE
      </div>
    </>
  );
};

export default S54;
