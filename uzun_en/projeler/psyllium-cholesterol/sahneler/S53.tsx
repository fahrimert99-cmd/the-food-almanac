// Sahne 53 — bölüm kartı: Recap (çok kısa).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/54", kirp: [160, 180, 1150, 923] },
    { gorsel: "tam/56", kirp: [80, 110, 1200, 950] },
  ]} />
);

export default S53;
