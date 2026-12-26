// Sahne 47 — boy farkı: 12 oz demleme kahve 110–250 mg
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBuyuk = K(2, "One large");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "12 ounce")} bitis={tBuyuk} capa={[660, 420]} konum={[320, 520]} metin="12 OZ BREWED" renk={RENK.altin} />
        <Etiket t={t} bas={tBuyuk} capa={[660, 420]} konum={[320, 520]} metin="LARGE COFFEE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Watch")} satirlar={["WATCH", "THE SIZE"]} x={80} y={220} boyut={104} />
      <VurguRozet t={t} bas={K(1, "110")} vurgu="110–250" not="mg caffeine in 12 oz brewed" x={1590} y={240} genislik={500} boyut={120} />
      <Not t={t} bas={K(2, "as much caffeine")} metin="may match the caffeine used in the trials" x={1590} y={500} hiza="orta" genislik={460} boyut={36} />
    </>
  );
};

export default S47;
