// Sahne 54 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [420, 390, 1140, 930] },
  { gorsel: "tam/56", kirp: [620, 200, 1500, 860] },
  { gorsel: "tam/49", kirp: [240, 120, 1140, 795] },
];

const S54: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S54;
