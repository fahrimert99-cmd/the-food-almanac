// Sahne 1 — kanca: 60 yaş üstü, Singapur çalışması, iki grup, yarıdan az olasılık.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, SP, VurguRozet, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCalisma = K(1, "Singapore"), tGrup = K(1, "over two");
  const tSonuc = K(1, "less than half");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1780])}>
        <Etiket t={t} bas={K(1, "mushroom portions")} capa={[470, 520]} konum={[250, 210]} metin="MUSHROOMS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "over 60") - 0.15} bitis={tCalisma - 0.2} satirlar={["OVER 60?", "LISTEN."]} x={1540} y={420} boyut={140} hiza="orta" />

      <Not t={t} bas={tCalisma} bitis={tGrup - 0.15} metin="A SINGAPORE STUDY" x={1540} y={225} hiza="orta" boyut={34} renk={RENK.altin} agirlik={800} genislik={640} />
      <BaslikBlok t={t} bas={K(1, "663")} bitis={tGrup - 0.15} satirlar={["663 ADULTS"]} x={1540} y={340} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "older")} bitis={tGrup - 0.15} vurgu="60+" not="older adults" x={1540} y={450} genislik={340} boyut={130} />

      <Not t={t} bas={tGrup} metin="PORTIONS A WEEK" x={1540} y={170} hiza="orta" boyut={32} renk={RENK.altin} agirlik={800} genislik={640} />
      <Liste t={t} x={1300} y={240} aralik={100} boyut={42} genislik={600} isaret="nokta" ogeler={[
        { bas: tGrup, metin: "OVER TWO" },
        { bas: K(1, "under one"), metin: "UNDER ONE", renk: RENK.lacivert },
      ]} />
      <VurguRozet t={t} bas={tSonuc} vurgu="UNDER HALF" not="the odds of mild memory problems" x={1540} y={500} genislik={600} boyut={120} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={tCalisma} />}
    </>
  );
};

export default S01;
