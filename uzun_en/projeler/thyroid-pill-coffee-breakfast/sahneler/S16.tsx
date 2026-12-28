// Sahne 16 — bölüm kartı: kahvaltı mı, yatmadan önce mi?
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/17", kirp: [40, 150, 920, 810] },
  { gorsel: "tam/21", kirp: [90, 180, 1050, 900] },
  { gorsel: "tam/22", kirp: [90, 100, 1010, 790] },
];

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "another time"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="ANOTHER TIME OF DAY?" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S16;
