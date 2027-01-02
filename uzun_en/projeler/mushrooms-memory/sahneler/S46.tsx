// Sahne 46 — bölüm kartı: mantarı haftaya katmak (PART 5).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/51", kirp: [150, 120, 1150, 870] },
  { gorsel: "tam/47", kirp: [120, 320, 680, 740] },
  { gorsel: "tam/50", kirp: [820, 160, 1700, 820] },
];

const S46: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S46;
