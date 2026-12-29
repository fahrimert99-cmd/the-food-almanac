// Sahne 56 — bölüm kartı: Recap.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/55", kirp: [240, 620, 960, 1080] },
  { gorsel: "tam/53", kirp: [500, 120, 1420, 810] },
];

const S56: React.FC<SP> = ({ t, s }) => <BolumKarti t={t} s={s} gorseller={GORSELLER} />;

export default S56;
