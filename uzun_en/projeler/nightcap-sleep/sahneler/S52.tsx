// Sahne 52
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Bölümün sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/47", kirp: [100, 260, 1140, 1040] },
  { gorsel: "tam/54", kirp: [220, 180, 1340, 1020] },
  { gorsel: "tam/53", kirp: [760, 180, 1840, 990] },
];

const S52: React.FC<SP> = ({ t, s }) => {
  return <BolumKarti t={t} s={s} gorseller={GORSELLER} />;
};

export default S52;
