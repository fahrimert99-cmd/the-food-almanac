// Sahne 60: özet bölüm kartı
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/61", kirp: [330, 260, 1450, 1100] },
    { gorsel: "tam/55", kirp: [80, 250, 960, 910] },
  ]} />
);

export default S60;
