// Sahne 52 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [280, 270, 1200, 960] },
  { gorsel: "tam/54", kirp: [360, 180, 1480, 1020] },
];

const S52: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S52;
