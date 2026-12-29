// Sahne 52 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Kart görselleri: özet sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [560, 270, 1360, 870] },
  { gorsel: "tam/54", kirp: [1320, 440, 1840, 830] },
  { gorsel: "tam/55", kirp: [310, 400, 890, 835] },
];

const S52: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S52;
