// Sahne 26 — bölüm kartı: "Kiwi After 60" (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [1040, 390, 1410, 668] },
  { gorsel: "tam/29", kirp: [560, 380, 1160, 830] },
  { gorsel: "tam/28", kirp: [660, 300, 1060, 600] },
];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "New Zealand"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
        border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
        fontSize: 28, letterSpacing: 2, color: RENK.murekkep }}>STUDY FROM NEW ZEALAND</div>
    </>
  );
};

export default S26;
