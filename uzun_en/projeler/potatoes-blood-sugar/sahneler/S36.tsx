// Sahne 36 — bölüm kartı: tatlı patates mi, beyaz patates mi?
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [60, 130, 1100, 910] },
  { gorsel: "tam/39", kirp: [120, 150, 1140, 915] },
  { gorsel: "tam/40", kirp: [80, 150, 1200, 990] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "switch"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>SWITCH TO SWEET?</div>
    </>
  );
};

export default S36;
