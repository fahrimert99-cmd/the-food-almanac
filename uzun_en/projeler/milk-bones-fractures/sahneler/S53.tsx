// Sahne 53 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Özet sahnelerinden kusursuz 4:3 kırpımlar (54'te imza dışarıda)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [700, 190, 1700, 940] },
  { gorsel: "tam/55", kirp: [520, 160, 1520, 910] },
  { gorsel: "tam/56", kirp: [480, 70, 1480, 820] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
