// Kapanış kartı: abone çağrısı.
import React from "react";
import { ANTON, BolumKarti, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "subscribe"), 0.6);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/51", kirp: [460, 90, 1460, 840] },
        { gorsel: "tam/54", kirp: [960, 180, 1500, 585] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "10px 44px", fontFamily: ANTON, fontSize: 48,
        letterSpacing: 3, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S55;
