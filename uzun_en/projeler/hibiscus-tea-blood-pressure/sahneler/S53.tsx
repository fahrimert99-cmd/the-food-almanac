// Sahne 53 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [680, 340, 1220, 745] },
  { gorsel: "tam/55", kirp: [480, 180, 1680, 1080] },
  { gorsel: "tam/56", kirp: [230, 200, 1130, 875] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
