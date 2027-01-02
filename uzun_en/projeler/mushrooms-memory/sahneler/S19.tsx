import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/20", kirp: [80, 300, 880, 900] },
    { gorsel: "tam/23", kirp: [460, 190, 1500, 970] },
    { gorsel: "tam/22", kirp: [1020, 250, 1800, 835] },
  ]} />
);
export default S19;
