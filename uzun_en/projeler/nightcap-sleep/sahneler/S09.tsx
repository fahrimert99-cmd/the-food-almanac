// Sahne 9 — BÖLÜM 1 kartı: içki neden işe yarıyor gibi gelir.
import React from "react";
import { AbsoluteFill, BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "start of the night") - 0.1, 0.55);
  return (
    <AbsoluteFill>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/10", kirp: [370, 90, 1590, 1005] },
        { gorsel: "tam/11", kirp: [60, 110, 1100, 890] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, whiteSpace: "nowrap" }}>AT THE START OF THE NIGHT</div>
    </AbsoluteFill>
  );
};

export default S09;
