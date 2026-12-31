import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Sahne 50: özet kartı (kısa sahne; yalnızca kart)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/51", kirp: [700, 500, 1400, 1025] },
  { gorsel: "tam/52", kirp: [400, 130, 1100, 655] },
  { gorsel: "tam/53", kirp: [600, 260, 1280, 770] },
];

const S50: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S50;
