// Sahne 18 — bölüm kartı: plastikteki kimyasallar.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [180, 140, 1100, 830] },
  { gorsel: "tam/20", kirp: [120, 250, 1140, 1015] },
  { gorsel: "tam/21", kirp: [1130, 200, 1810, 710] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "BPA"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 34px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: RENK.murekkep }}>BPA</div>
    </>
  );
};

export default S18;
