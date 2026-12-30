// Sahne 38 — bölüm kartı: kutu seçimi
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/39", kirp: [160, 260, 1160, 1010] },
  { gorsel: "tam/41", kirp: [1170, 300, 1830, 795] },
  { gorsel: "tam/40", kirp: [140, 260, 1100, 980] },
];

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "back of the label"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
        border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>CHECK THE BACK LABEL</div>
    </>
  );
};

export default S38;
