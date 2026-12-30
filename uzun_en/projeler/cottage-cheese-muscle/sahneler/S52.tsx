// Sahne 52 — özet kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [180, 260, 960, 845] },
  { gorsel: "tam/54", kirp: [270, 420, 1070, 1020] },
  { gorsel: "tam/55", kirp: [480, 200, 1280, 800] },
];

const S52: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S52;
