// Sahne 36 — bölüm kartı: henüz bilmediklerimiz (PART 5).
import React from "react";
import { BolumKarti, Ikon, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [80, 350, 640, 770] },
  { gorsel: "tam/38", kirp: [180, 290, 940, 860] },
  { gorsel: "tam/39", kirp: [1120, 400, 1700, 835] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Ikon t={t} bas={K(0, "cannot tell")} ad="soru" x={190} y={840} boyut={100} zemin={RENK.altin} />
    </>
  );
};

export default S36;
