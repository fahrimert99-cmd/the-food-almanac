// Sahne 49 — besin kaynakları
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tCok = K(2, "a lot"), tGerek = K(3, "don't need"), tBaz = K(4, "base"), tTak = K(4, "supplement");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(1, "beef")} capa={[960, 580]} konum={[1130, 270]} metin="BEEF" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "salmon")} capa={[560, 480]} konum={[340, 270]} metin="SALMON" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "food")} metin={b.satirlar[0]} x={1610} y={180} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "one to two")} bitis={K(2, "So") - 0.1} vurgu={b.vurgu!} not="creatine per pound of raw beef or salmon"
        x={1610} y={300} genislik={500} />
      <VurguRozet t={t} bas={tCok} bitis={tGerek - 0.1} vurgu="A LOT" not="of meat or fish every day to get several grams" x={1610} y={300}
        genislik={500} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tGerek} bitis={tBaz - 0.1} vurgu="NO NEED" not="to eat that much" x={1610} y={300} genislik={500}
        renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tBaz} vurgu="FOOD" not="gives you a base" x={1610} y={300} genislik={460} boyut={90} renk={RENK.koyuYesil} />
      <Not t={t} bas={tTak} metin="+ a supplement is one way to add to it" x={1610} y={540} hiza="orta" genislik={500} agirlik={800} />
    </>
  );
};

export default S49;
