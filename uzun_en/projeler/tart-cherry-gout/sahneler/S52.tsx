// Sahne 52 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [460, 110, 1460, 860] },
  { gorsel: "tam/54", kirp: [240, 330, 920, 840] },
  { gorsel: "tam/55", kirp: [170, 240, 970, 840] },
];

const S52: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S52;
