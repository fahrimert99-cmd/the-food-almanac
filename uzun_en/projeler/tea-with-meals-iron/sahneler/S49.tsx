// Sahne 49 — özet bölümü kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Özet sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [340, 120, 1780, 1200 - 120] },
  { gorsel: "tam/51", kirp: [100, 90, 1420, 1080] },
  { gorsel: "tam/53", kirp: [720, 45, 1900, 930] },
];

const S49: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S49;
