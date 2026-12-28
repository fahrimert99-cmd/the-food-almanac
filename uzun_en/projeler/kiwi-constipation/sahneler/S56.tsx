// Sahne 56 — özet kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/57", kirp: [480, 160, 1480, 910] },
  { gorsel: "tam/58", kirp: [300, 150, 1300, 900] },
  { gorsel: "tam/59", kirp: [300, 100, 1260, 820] },
];

const S56: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S56;
