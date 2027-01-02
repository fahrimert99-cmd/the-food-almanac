import React from "react";
import { BolumKarti, SP } from "../kutuphane";

// Özet kartı
const S59: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/60", kirp: [260, 380, 900, 860] },
    { gorsel: "tam/62", kirp: [600, 300, 1480, 960] },
    { gorsel: "tam/57", kirp: [1000, 480, 1720, 1020] },
  ]} />
);
export default S59;
