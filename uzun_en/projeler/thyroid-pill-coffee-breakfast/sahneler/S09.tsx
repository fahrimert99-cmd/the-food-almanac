// Sahne 9 — bölüm kartı: kahve deneyi (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [150, 150, 1010, 795] },
  { gorsel: "tam/10", kirp: [820, 80, 1660, 710] },
  { gorsel: "tam/13", kirp: [230, 180, 1090, 825] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "close look"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al, background: RENK.lacivert,
        color: "#fff", borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>
        A CLOSER LOOK
      </div>
    </>
  );
};

export default S09;
