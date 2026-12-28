// Sahne 49 — özet bölüm kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/50", kirp: [240, 40, 1560, 1030] },
    { gorsel: "tam/51", kirp: [280, 90, 1530, 1030] },
    { gorsel: "tam/53", kirp: [100, 80, 1420, 1070] },
  ]} />
);

export default S49;
