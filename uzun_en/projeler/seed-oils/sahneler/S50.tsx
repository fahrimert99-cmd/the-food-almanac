// Sahne 50 — özet bölüm kartı (kısa): kartlar yelpaze gibi açılır.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/51", kirp: [380, 150, 1340, 870] },
  { gorsel: "tam/52", kirp: [80, 130, 980, 805] },
  { gorsel: "tam/53", kirp: [330, 100, 1590, 1045] },
];

const S50: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S50;
