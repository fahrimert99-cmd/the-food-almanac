// Sahne 54 — RECAP bölüm kartı (çok kısa: yalnızca kart).
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/56", kirp: [130, 270, 930, 870] },
    { gorsel: "tam/56", kirp: [1000, 260, 1800, 860] },
    { gorsel: "tam/55", kirp: [520, 190, 1420, 865] },
  ]} />
);

export default S54;
