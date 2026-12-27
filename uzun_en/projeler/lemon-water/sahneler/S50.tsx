// Bölüm kartı: özet.
import React from "react";
import { BolumKarti, SP } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => (
  <BolumKarti t={t} s={s} gorseller={[
    { gorsel: "tam/51", kirp: [460, 90, 1460, 840] },
    { gorsel: "tam/54", kirp: [960, 180, 1500, 585] },
    { gorsel: "tam/52", kirp: [220, 450, 780, 870] },
  ]} />
);

export default S50;
