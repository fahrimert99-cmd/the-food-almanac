// Sahne 8 — takviye depoyu tamamlar: fikir zinciri (kesin sonuç değil, "fikir").
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIdea = K(1, "idea");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "supplement")} capa={[330, 260]} konum={[760, 170]} metin="SUPPLEMENT" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "each exercise")} capa={[870, 850]} konum={[900, 620]} metin="EACH SESSION" renk={RENK.yesil} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "tops")} satirlar={s.meta.baslik?.satirlar ?? []} x={1860} y={220} boyut={140} hiza="sag" />
      <Not t={t} bas={tIdea} metin="THE IDEA" x={1140} y={468} boyut={28} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1140} y={530} aralik={110} boyut={40} genislik={760} ogeler={[
        { bas: K(1, "fuller stores"), metin: "Fuller stores" },
        { bas: K(1, "a little more work"), metin: "Maybe a little more work" },
        { bas: K(1, "over months"), metin: "Over months, it adds up" },
      ]} />
    </>
  );
};

export default S08;
