// Sahne 54 — özet bölümü kartı.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "recap"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/55", kirp: [120, 200, 1160, 980] },
        { gorsel: "tam/57", kirp: [480, 180, 1440, 900] },
        { gorsel: "tam/58", kirp: [320, 240, 1280, 960] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 810, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%" }}>
        <Hap metin="QUICK RECAP" renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S54;
