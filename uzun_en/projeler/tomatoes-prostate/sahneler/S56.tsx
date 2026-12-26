// Sahne 56: kapanış kartı + abone ol hapı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.6);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/53", kirp: [40, 140, 1180, 995] },
        { gorsel: "tam/54", kirp: [440, 200, 1500, 995] },
        { gorsel: "tam/55", kirp: [390, 170, 1490, 995] },
      ]} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
          background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "18px 46px", fontFamily: INTER, fontWeight: 800,
          fontSize: 38, letterSpacing: 4, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>SUBSCRIBE</div>
      )}
    </>
  );
};

export default S56;
