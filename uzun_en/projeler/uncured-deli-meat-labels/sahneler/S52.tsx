// Sahne 52 — özet kartı.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/54", kirp: [200, 360, 940, 915] },
    { gorsel: "tam/55", kirp: [440, 300, 1160, 840] },
  ]} />
);

export default S52;
