// Sahne 55 — özet kartı.
import React from "react";
import { BolumKarti, Ikon, RENK, SP, kelimeZamani } from "../kutuphane";

// 58'de yalnızca kavanoz: ilaç kutusundaki bozuk yazılar dışarıda
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/56", kirp: [430, 300, 1470, 1080] },
  { gorsel: "tam/57", kirp: [390, 290, 1250, 935] },
  { gorsel: "tam/58", kirp: [520, 440, 1040, 830] },
];

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <Ikon t={t} bas={K(0, "recap")} ad="onay" x={186} y={840} boyut={92} zemin={RENK.yesil} />
    </>
  );
};

export default S55;
