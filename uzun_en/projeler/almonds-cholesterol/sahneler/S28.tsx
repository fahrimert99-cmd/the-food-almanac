// Sahne 28 — iki porsiyonun doğrudan kıyası: iki kavanoz.
import React from "react";
import { Baslik, Etiket, Ikon, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1840])}>
        <Etiket t={t} bas={K(0, "two portions")} capa={[560, 640]} konum={[250, 520]} metin="SMALLER PORTION" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "head to head")} capa={[1380, 640]} konum={[1680, 520]} metin="LARGER PORTION" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Toronto")} bitis={gecis} metin="Toronto study" />
      <Baslik t={t} bas={K(0, "compared")} bitis={gecis} metin="HEAD TO HEAD" x={960} y={100} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "more improvement")} bitis={gecis} vurgu="MORE" not="improvement with more almonds" x={1700} y={640} genislik={340} boyut={80} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "ideal amount")} metin="IDEAL AMOUNT?" x={960} y={100} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "unsettled")} metin="STILL UNSETTLED" x={240} y={730} boyut={54} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={K(1, "unsettled")} ad="soru" x={960} y={500} boyut={100} zemin={RENK.altin} />
    </>
  );
};

export default S28;
