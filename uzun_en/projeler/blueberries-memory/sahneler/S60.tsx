// Sahne 60 — özet bölüm kartı (çok kısa).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/61", kirp: [230, 240, 1070, 870] },
  { gorsel: "tam/62", kirp: [1000, 360, 1640, 840] },
  { gorsel: "tam/63", kirp: [880, 340, 1680, 940] },
];

const S60: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S60;
