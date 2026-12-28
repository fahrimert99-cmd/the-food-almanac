// Sahne 19 — bölüm kartı (PART 3): altı aylık deney.
import React from "react";
import { BolumKarti, INTER, kelimeZamani, pop, RENK, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/21", kirp: [120, 240, 1080, 960] },
  { gorsel: "tam/22", kirp: [990, 250, 1790, 850] },
  { gorsel: "tam/24", kirp: [130, 130, 1210, 940] },
];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "Flax"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999,
        padding: "10px 30px 10px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 2, color: RENK.lacivert }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.altin }} />
        FLAX-PAD
      </div>
    </>
  );
};

export default S19;
