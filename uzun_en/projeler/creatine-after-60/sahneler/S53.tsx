// Sahne 53 — özet bölüm kartı
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/54", kirp: [40, 40, 1340, 1015] },
    { gorsel: "tam/55", kirp: [1130, 270, 1880, 832] },
  ]} />
);

export default S53;
