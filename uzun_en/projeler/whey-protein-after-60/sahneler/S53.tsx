// Sahne 53 — bölüm kartı: özet (RECAP). Kısa sahne: ek öğe yok.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [120, 120, 1240, 960] },
  { gorsel: "tam/55", kirp: [300, 150, 1500, 1050] },
  { gorsel: "tam/49", kirp: [40, 280, 920, 940] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
