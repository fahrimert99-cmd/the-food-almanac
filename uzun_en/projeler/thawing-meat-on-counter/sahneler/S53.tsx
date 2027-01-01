// Sahne 53 — özet kartı. Görseller 55. sahneden: buzdolabı, soğuk su, mikrodalga.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [150, 215, 750, 665] },
  { gorsel: "tam/55", kirp: [640, 450, 1240, 900] },
  { gorsel: "tam/55", kirp: [1215, 320, 1835, 785] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
