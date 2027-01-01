// Sahne 5 — bölüm kartı: canlı kemik.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [60, 80, 1160, 905] },
  { gorsel: "tam/07", kirp: [60, 150, 960, 825] },
  { gorsel: "tam/08", kirp: [130, 70, 1050, 760] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "living tissue"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
        border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>LIVING TISSUE</div>
    </>
  );
};

export default S05;
