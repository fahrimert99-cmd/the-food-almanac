// Sahne 7 — ölçü kabı: bir su bardağı çiğ beyaz mantar, yaklaşık 70 g ve 15 kalori.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sayac } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCup = K(1, "One cup"), tKal = K(1, "only around");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [20, 45, 1740])}>
        <Etiket t={t} bas={K(1, "raw white")} capa={[450, 330]} konum={[230, 150]} metin="RAW WHITE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "light")} bitis={tCup - 0.4} satirlar={["A LIGHT", "FOOD"]} x={1500} y={380} boyut={130} hiza="orta" />
      <BaslikBlok t={t} bas={tCup} satirlar={s.meta.baslik?.satirlar ?? ["ONE CUP RAW"]} x={1500} y={220} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "about 70")} vurgu="≈ 70 g" x={1500} y={320} genislik={380} boyut={88} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={tKal} vurgu={`≈ ${sayac(t, tKal, 15, Math.max(0.5, K(1, "15") - tKal))}`} not="calories" x={1500} y={500}
        genislik={460} boyut={190} />
    </>
  );
};

export default S07;
