// Sahne 45 — lion's mane ürünleri standart değil; sinir iddiaları hücre/hayvan çalışmasına dayanıyor.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "Lion's mane")} bitis={gecis} capa={[1060, 300]} konum={[1700, 150]} metin="LION'S MANE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "two bottles")} bitis={gecis} capa={[470, 240]} konum={[190, 330]} metin="TWO BOTTLES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cell")} capa={[1500, 300]} konum={[1640, 160]} metin="CELL & ANIMAL WORK" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "standardized")} bitis={gecis} metin="NOT STANDARDIZED" x={1120} y={115} boyut={68} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "new nerves")} metin="NEW NERVES?" x={960} y={115} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <BaslikBlok t={t} bas={K(1, "not on proof")} satirlar={["NOT PROVEN", "IN PEOPLE"]} x={170} y={420} boyut={54} hiza="orta"
        renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export default S45;
