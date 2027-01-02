// Sahne 42 — öğütme farkı: badem ezmesi, bütün ve kıyılmış badem.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [55, 30, 1810], [15, 8, 1890])}>
        <Etiket t={t} bas={K(1, "almond butter")} capa={[870, 520]} konum={[380, 430]} metin="ALMOND BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "whole")} capa={[545, 640]} konum={[230, 730]} metin="WHOLE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "chopped")} capa={[1330, 830]} konum={[1660, 880]} metin="CHOPPED" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Grinding")} satirlar={["GRINDING", "CHANGES IT"]} x={70} y={190} boyut={80} />
      <Not t={t} bas={K(1, "calories you would expect")} metin="Butter: about the expected calories" x={1860} y={350} hiza="sag" genislik={430} boyut={34} agirlik={800} />
      <Not t={t} bas={K(1, "delivered less")} metin="Whole and chopped: fewer" x={1860} y={500} hiza="sag" genislik={430} boyut={34} agirlik={800} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "later study")} metin={s.meta.etiket} />}
    </>
  );
};

export default S42;
