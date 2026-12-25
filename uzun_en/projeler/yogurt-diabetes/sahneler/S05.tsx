// Sahne 5 — bölüm kartı: kapta ne var (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [80, 300, 1120, 1080] },
  { gorsel: "tam/07", kirp: [500, 190, 1440, 895] },
  { gorsel: "tam/08", kirp: [270, 160, 1170, 835] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "oldest foods"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="ONE OF THE OLDEST FOODS" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S05;
