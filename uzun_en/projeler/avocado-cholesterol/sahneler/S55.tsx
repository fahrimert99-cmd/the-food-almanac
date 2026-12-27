// Sahne 55 — özet kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/56", kirp: [140, 260, 980, 890] },
  { gorsel: "tam/57", kirp: [110, 350, 1010, 1025] },
  { gorsel: "tam/58", kirp: [500, 250, 1380, 910] },
];

const S55: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S55;
