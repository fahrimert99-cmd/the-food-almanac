// Sahne 51 — özet kartı: "Let's recap."
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/52", kirp: [320, 120, 1573, 1060] },
  { gorsel: "tam/53", kirp: [630, 120, 1810, 1005] },
  { gorsel: "tam/54", kirp: [130, 220, 1210, 1030] },
];

const S51: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S51;
