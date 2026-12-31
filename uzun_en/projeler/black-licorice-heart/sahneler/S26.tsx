// Sahne 26 — bölüm kartı: kim daha hassas (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/31", kirp: [200, 280, 1000, 880] },
  { gorsel: "tam/29", kirp: [1150, 620, 1750, 1070] },
  { gorsel: "tam/27", kirp: [350, 60, 990, 540] },
];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "many older adults"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>INCLUDES MANY OLDER ADULTS</div>
    </>
  );
};

export default S26;
