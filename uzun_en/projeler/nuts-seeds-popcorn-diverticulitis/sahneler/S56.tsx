// Sahne 56 — kapanış kartı + abone hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} />
      <div style={{ position: "absolute", left: 960, top: 770, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 54px", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, letterSpacing: 4, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S56;
