// Sahne 58 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/59", kirp: [1110, 170, 1730, 635] },
  { gorsel: "tam/60", kirp: [360, 130, 1560, 1030] },
  { gorsel: "tam/61", kirp: [560, 130, 1720, 1000] },
];

const S58: React.FC<SP> = (p) => <BolumKarti {...p} gorseller={GORSELLER} />;

export default S58;
