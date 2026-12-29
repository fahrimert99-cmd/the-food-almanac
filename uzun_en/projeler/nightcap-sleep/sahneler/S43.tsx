// Bölüm kartı: daha iyi bir gece.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "five"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/47", kirp: [60, 250, 920, 895] },
        { gorsel: "tam/48", kirp: [330, 100, 1590, 1045] },
        { gorsel: "tam/49", kirp: [60, 130, 1120, 925] },
      ]} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="5 PRACTICAL IDEAS" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S43;
