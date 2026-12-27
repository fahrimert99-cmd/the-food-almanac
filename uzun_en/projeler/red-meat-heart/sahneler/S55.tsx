// Sahne 55 — özet kartı: "Let's recap."
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Kart görselleri: özet sahnelerinden 4:3 kırpımlar (pastırma, taze et, baklagil kâsesi).
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/56", kirp: [210, 260, 930, 800] },
  { gorsel: "tam/56", kirp: [1030, 240, 1750, 780] },
  { gorsel: "tam/57", kirp: [270, 240, 1070, 840] },
];

const S55: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S55;
