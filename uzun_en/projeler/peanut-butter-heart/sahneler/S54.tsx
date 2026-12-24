// Sahne 54 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/55", kirp: [340, 130, 1500, 1000] },
    { gorsel: "tam/51", kirp: [40, 160, 1240, 1060] },
  ]} />
);

export default S54;
