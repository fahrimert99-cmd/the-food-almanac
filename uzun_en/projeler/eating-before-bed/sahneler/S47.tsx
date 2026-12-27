// Sahne 47 — kas sorusu: 48 yaşlı erkek, uyku öncesi kazein
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), t2 = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [80, 30, 1760])}>
        <Etiket t={t} bas={K(1, "40 grams")} capa={[790, 640]} konum={[360, 760]} metin="40 g CASEIN" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "a milk protein")} capa={[790, 760]} konum={[360, 870]} metin="A MILK PROTEIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "before sleep")} capa={[990, 250]} konum={[1340, 190]} metin="BEFORE SLEEP" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={0.05} bitis={t2 + 0.6} metin="WHAT ABOUT" x={70} y={240} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "muscle")} bitis={t2 + 0.6} metin="MUSCLE?" x={70} y={340} boyut={100} renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} bas={t2} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(1, "48 men")} vurgu="48" not="men in the trial" x={230} y={420} genislik={330} />
      <VurguRozet t={t} bas={K(1, "72")} vurgu="72" not="average age" x={1690} y={420} genislik={330} renk={RENK.yesil} />
    </>
  );
};

export default S47;
