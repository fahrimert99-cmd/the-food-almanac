// Sahne 53 — kısa özet kartı (RECAP).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [150, 180, 990, 810] },
  { gorsel: "tam/50", kirp: [120, 240, 1080, 960] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
