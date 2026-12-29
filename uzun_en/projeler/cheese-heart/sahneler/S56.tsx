// Sahne 56 — bölüm kartı: "Recap".
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [440, 140, 1560, 980] },
  { gorsel: "tam/31", kirp: [150, 300, 950, 900] },
  { gorsel: "tam/53", kirp: [320, 40, 1640, 1030] },
];

const S56: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S56;
