// Sahne 31 — bölüm kartı: dürüst kısım (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 32'de mezura yazıları kırpım dışında
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/32", kirp: [760, 180, 1360, 630] },
  { gorsel: "tam/34", kirp: [380, 260, 1420, 1040] },
  { gorsel: "tam/35", kirp: [760, 180, 1720, 900] },
];

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "something else"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep, whiteSpace: "nowrap" }}>SAME TRIAL, SOMETHING ELSE</div>
    </>
  );
};

export default S31;
