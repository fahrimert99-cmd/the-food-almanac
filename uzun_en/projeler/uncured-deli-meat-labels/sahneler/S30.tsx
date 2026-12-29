// Sahne 30 — bölüm kartı: sodyum (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/32", kirp: [450, 210, 1470, 975] },
  { gorsel: "tam/33", kirp: [100, 120, 1180, 930] },
  { gorsel: "tam/35", kirp: [90, 130, 1230, 985] },
];

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "Sodium"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 38px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 6 }}>SODIUM</div>
    </>
  );
};

export default S30;
