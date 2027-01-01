import React from "react";
import { BolumKarti, Not, RENK, SP, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/20", kirp: [720, 120, 1920, 1020] },
        { gorsel: "tam/21", kirp: [90, 40, 950, 685] },
        { gorsel: "tam/22", kirp: [120, 160, 800, 670] },
      ]} />
      <Not t={t} bas={K(1, "struggling")} metin="Struggling may mean more to gain" x={140} y={790} boyut={36} renk={RENK.altin} agirlik={800} />
    </>
  );
};
export default S19;
