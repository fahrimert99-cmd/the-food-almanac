// Sahne 36 — bölüm kartı: "What the almonds replace" (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [560, 430, 1360, 1030] },
  { gorsel: "tam/38", kirp: [90, 260, 970, 920] },
  { gorsel: "tam/39", kirp: [100, 200, 1140, 980] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "swap"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>THE SWAP WE PROMISED</div>
    </>
  );
};

export default S36;
