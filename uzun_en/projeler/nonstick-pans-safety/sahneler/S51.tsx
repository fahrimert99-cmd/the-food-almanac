// Sahne 51 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [400, 430, 1320, 1120] },
  { gorsel: "tam/53", kirp: [560, 90, 1720, 960] },
  { gorsel: "tam/52", kirp: [80, 250, 960, 910] },
];

const S51: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S51;
