// Sahne 53 — bölüm kartı: CBT-I (PART 8).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Saat (54) kırpım dışında
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [200, 300, 1160, 1020] },
  { gorsel: "tam/55", kirp: [60, 60, 1020, 780] },
];

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "cognitive"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="COGNITIVE BEHAVIORAL THERAPY" renk={RENK.yesil} boyut={28} />
      </div>
    </>
  );
};

export default S53;
