// Sahne 22 — bölüm kartı: et suyu denemeleri nerede? (PART 3)
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/23", kirp: [540, 150, 1740, 1050] },
  { gorsel: "tam/24", kirp: [530, 100, 1790, 1045] },
  { gorsel: "tam/25", kirp: [30, 165, 1010, 900] },
];

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "broth itself"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
        border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>BROTH ITSELF: TESTED?</div>
    </>
  );
};

export default S22;
