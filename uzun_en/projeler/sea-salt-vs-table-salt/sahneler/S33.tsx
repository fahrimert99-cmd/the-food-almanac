// Sahne 33 — bölüm kartı (PART 4): sodyum asıl nereden geliyor.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [200, 230, 920, 770] },
  { gorsel: "tam/36", kirp: [330, 230, 1110, 815] },
  { gorsel: "tam/38", kirp: [90, 90, 1210, 930] },
];

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "not where"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        MOSTLY NOT THE SHAKER
      </div>
    </>
  );
};

export default S33;
