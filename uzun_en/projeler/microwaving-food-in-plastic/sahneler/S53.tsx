// Sahne 53 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [60, 90, 1140, 900] },
  { gorsel: "tam/52", kirp: [430, 215, 1270, 845] },
  { gorsel: "tam/56", kirp: [570, 300, 1450, 960] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
