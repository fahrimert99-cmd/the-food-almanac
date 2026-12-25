// Sahne 60 — kapanış kartı.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "subscribe"), 0.55);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/57", kirp: [200, 70, 1160, 790] },
        { gorsel: "tam/59", kirp: [520, 270, 1240, 810] },
        { gorsel: "tam/58", kirp: [690, 340, 1230, 745] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 812, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "10px 44px", fontFamily: ANTON, fontSize: 44,
        letterSpacing: 2 }}>SUBSCRIBE</div>
    </>
  );
};

export default S60;
