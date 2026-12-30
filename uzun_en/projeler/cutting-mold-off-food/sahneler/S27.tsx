// Sahne 27 — bölüm kartı: "Trim or toss?" (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/28", kirp: [60, 250, 1040, 985] },
  { gorsel: "tam/30", kirp: [380, 140, 1540, 1010] },
  { gorsel: "tam/32", kirp: [300, 180, 1340, 960] },
];

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "how easily"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "12px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        HOW EASILY CAN MOLD GET IN?
      </div>
    </>
  );
};

export default S27;
