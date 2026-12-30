// Sahne 5: bölüm kartı "More than a fuzzy spot".
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [100, 20, 980, 680] },
  { gorsel: "tam/07", kirp: [440, 190, 1040, 640] },
  { gorsel: "tam/08", kirp: [120, 170, 920, 770] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "Not all"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
        border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep }}>NOT ALL EASY TO SEE</div>
    </>
  );
};

export default S05;
