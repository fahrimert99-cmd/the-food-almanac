// Sahne 53 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [840, 80, 1720, 740] },
  { gorsel: "tam/55", kirp: [440, 200, 1500, 995] },
  { gorsel: "tam/56", kirp: [420, 200, 1480, 995] },
];

const S53: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S53;
