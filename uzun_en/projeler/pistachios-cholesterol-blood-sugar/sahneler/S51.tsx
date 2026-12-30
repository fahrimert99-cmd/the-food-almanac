import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/52", kirp: [180, 280, 1120, 985] },
    { gorsel: "tam/55", kirp: [90, 270, 930, 900] },
    { gorsel: "tam/56", kirp: [350, 50, 1630, 1010] },
  ]} />
);

export default S51;
