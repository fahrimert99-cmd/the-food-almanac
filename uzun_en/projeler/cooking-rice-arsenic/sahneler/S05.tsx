// Sahne 5 — bölüm kartı; altta tek küçük hap.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "Nobody"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/07", kirp: [480, 170, 1440, 890] },
        { gorsel: "tam/08", kirp: [20, 80, 1100, 890] },
        { gorsel: "tam/10", kirp: [40, 80, 1180, 935] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>NOT ADDED ON PURPOSE</div>
    </>
  );
};

export default S05;
