// Sahne 12 — bölüm kartı: gerçek bir vaka (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/13", kirp: [330, 150, 1130, 750] },
  { gorsel: "tam/15", kirp: [120, 340, 960, 970] },
];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Massachusetts General Hospital"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
        padding: "12px 30px 12px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.altin }} />
        MASSACHUSETTS GENERAL HOSPITAL
      </div>
    </>
  );
};

export default S12;
