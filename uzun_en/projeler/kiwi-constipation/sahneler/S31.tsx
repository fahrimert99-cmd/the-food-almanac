// Sahne 31 — bölüm kartı: "A Sponge of Fiber" (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/33", kirp: [130, 190, 1210, 1000] },
  { gorsel: "tam/35", kirp: [420, 130, 1540, 970] },
  { gorsel: "tam/36", kirp: [440, 160, 1480, 940] },
];

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "water"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
        padding: "10px 30px 10px 22px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>
        <svg width={28} height={36} viewBox="0 0 28 36"><path d="M14 2 C14 2 2 17 2 23 a12 12 0 0 0 24 0 C26 17 14 2 14 2 Z" fill="#4F86B5" /></svg>
        LEADING CLUE: WATER
      </div>
    </>
  );
};

export default S31;
