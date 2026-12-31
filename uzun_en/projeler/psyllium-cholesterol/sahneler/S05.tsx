import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// bölümün sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/04", kirp: [700, 770, 1180, 1080] },
  { gorsel: "tam/06", kirp: [1040, 480, 1700, 975] },
  { gorsel: "tam/07", kirp: [630, 340, 1110, 700] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Plantago"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>PLANTAGO OVATA</div>
    </>
  );
};

export default S05;
