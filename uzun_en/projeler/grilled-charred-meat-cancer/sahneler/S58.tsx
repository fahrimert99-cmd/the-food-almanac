// Sahne 58 — kapanış kartı: abone ol çağrısı + eğitim amaçlı uyarı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.6);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/55", kirp: [420, 180, 1420, 930] },
        { gorsel: "tam/56", kirp: [330, 150, 1210, 810] },
        { gorsel: "tam/57", kirp: [430, 130, 1390, 850] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "18px 52px", fontFamily: INTER, fontWeight: 800,
        fontSize: 40, letterSpacing: 5, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>SUBSCRIBE</div>
    </>
  );
};

export default S58;
