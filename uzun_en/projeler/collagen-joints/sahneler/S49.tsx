// Sahne 49 — adım 2: içerik listesi ve karışımlar.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(1, "ingredient")} capa={[470, 520]} konum={[190, 300]} metin="INGREDIENTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "blends")} capa={[800, 900]} konum={[1020, 390]} metin="JOINT BLENDS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0} metin="STEP 2" x={1500} y={170} boyut={60} hiza="orta" renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(2, "Some")} satirlar={s.meta.baslik!.satirlar} x={1500} y={290} boyut={108} hiza="orta" />
      <Liste t={t} x={1230} y={520} aralik={96} boyut={38} isaret="nokta" genislik={660} ogeler={[
        { bas: K(2, "glucosamine"), metin: "Glucosamine", renk: RENK.altin },
        { bas: K(2, "interact"), metin: "May interact with warfarin", renk: RENK.mercan },
        { bas: K(2, "advises"), metin: "Guideline advises against", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(2, "knees")} metin="for knees" x={1303} y={763} boyut={30} />
    </>
  );
};

export default S49;
