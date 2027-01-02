// Sahne 49 — sodyum sınırı: 2.300 altı, ideali 1.500; paketli gıda ve tuzlu süsler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const X = 1530;

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(2, "packaged")} capa={[800, 250]} konum={[1070, 130]} metin="PACKAGED FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "restaurant")} capa={[1010, 640]} konum={[1290, 760]} metin="RESTAURANT FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "salty")} capa={[310, 320]} konum={[250, 140]} metin="SALTY TOPPINGS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "melon")} capa={[420, 820]} konum={[230, 930]} metin="YOUR MELON" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Keep")} metin={b?.satirlar[0] ?? ""} x={X} y={250} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "sodium")} metin={b?.satirlar[1] ?? ""} x={X} y={370} boyut={128} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "under")} vurgu="<2,300" not="mg a day" x={1340} y={465} genislik={340} boyut={92} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "ideally")} vurgu={b?.vurgu ?? "1,500"} not={b?.not} x={1710} y={465} genislik={340} boyut={92} renk={RENK.koyuYesil} />
    </>
  );
};

export default S49;
