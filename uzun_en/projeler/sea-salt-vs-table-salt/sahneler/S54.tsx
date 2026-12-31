// Sahne 54: özet kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [260, 80, 1660, 1000] },
  { gorsel: "tam/56", kirp: [520, 120, 1560, 900] },
  { gorsel: "tam/57", kirp: [320, 180, 1600, 1040] },
];

const S54: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S54;
