// Sahne 36 — tuzluk küçük pay; FDA benzer tablo veriyor (%70'ten fazla paketli/hazır).
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(1, "not a national");
  const tFda = K(1, "Food and Drug");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [20, 90, 1740])}>
        <Etiket t={t} bas={K(0, "salt on your table")} capa={[260, 640]} konum={[240, 260]} metin="YOUR SHAKER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "packaged and prepared")} capa={[1060, 850]} konum={[1500, 900]} metin="PACKAGED + PREPARED" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "only a small")} satirlar={s.meta.baslik?.satirlar ?? []} x={1530} y={220} boyut={104} hiza="orta" />
      <Not t={t} bas={tAma} bitis={tFda - 0.2} metin="Not a national sample" x={1530} y={470} hiza="orta" genislik={620} agirlik={800} />
      <Not t={t} bas={tFda} metin="US Food and Drug Administration" x={1530} y={440} hiza="orta" genislik={700} agirlik={800} boyut={30} />
      <VurguRozet t={t} bas={K(1, "over 70")} vurgu="70%+" not="from packaged and prepared foods" x={1530} y={520} genislik={500} boyut={130}
        renk={RENK.mercan} />
    </>
  );
};

export default S36;
