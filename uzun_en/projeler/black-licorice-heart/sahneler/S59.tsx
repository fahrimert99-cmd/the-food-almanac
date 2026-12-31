// Sahne 59 — özet kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/60", kirp: [240, 300, 1040, 900] },
  { gorsel: "tam/62", kirp: [700, 250, 1380, 760] },
  { gorsel: "tam/61", kirp: [300, 280, 1100, 880] },
];

const S59: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S59;
