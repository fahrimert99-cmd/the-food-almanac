// Sahne 53 — bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/54", kirp: [330, 80, 1590, 1025] },
    { gorsel: "tam/56", kirp: [760, 190, 1780, 955] },
    { gorsel: "tam/55", kirp: [150, 150, 1310, 1020] },
  ]} />
);

export default S53;
