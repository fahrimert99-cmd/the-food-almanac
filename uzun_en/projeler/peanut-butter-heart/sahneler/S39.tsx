// Sahne 39 — bölüm kartı: kavanozda neye bakılır (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/40", kirp: [30, 60, 990, 780] },
  { gorsel: "tam/41", kirp: [450, 140, 1450, 890] },
  { gorsel: "tam/44", kirp: [150, 130, 1150, 880] },
];

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "name on the jar"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "13px 30px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        UNITED STATES: THE NAME MEANS SOMETHING</div>
    </>
  );
};

export default S39;
