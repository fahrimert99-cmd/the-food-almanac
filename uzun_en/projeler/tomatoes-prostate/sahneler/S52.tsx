// Sahne 52 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [80, 140, 1040, 860] },
  { gorsel: "tam/54", kirp: [480, 180, 1440, 900] },
  { gorsel: "tam/55", kirp: [480, 180, 1440, 900] },
];

const S52: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S52;
