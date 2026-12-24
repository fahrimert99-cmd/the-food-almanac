// Sahne 53 — bütün yer fıstığını dene.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 60, 1780])}>
        <Etiket t={t} bas={K(0, "whole peanuts")} capa={[430, 560]} konum={[360, 300]} metin="WHOLE PEANUTS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "give")} satirlar={s.meta.baslik!.satirlar} x={1530} y={230} boyut={96} hiza="orta" />
      <Liste t={t} x={1232} y={440} aralik={112} boyut={34} isaret="onay" genislik={660} ogeler={[
        { bas: K(1, "better long term evidence"), metin: "Better long term evidence" },
        { bas: K(1, "small unsalted handful"), metin: "Small unsalted handful" },
        { bas: K(1, "chew and swallow"), metin: "Only if safe to chew and swallow", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S53;
