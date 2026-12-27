// Sahne 63 — taze ya da donmuş, yaklaşık bir bardak, kalkan değil.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S63: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/63" pencere={kameraYolu(t, s.sure, [30, 20, 1850], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Fresh")} capa={[1330, 640]} konum={[1600, 390]} metin="FRESH" renk={RENK.yesil} boyut={36} />
        <Etiket t={t} bas={K(0, "frozen")} capa={[640, 600]} konum={[260, 560]} metin="FROZEN" renk={RENK.altin} boyut={36} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "cup")} bitis={son} vurgu="≈ 1 CUP" not="matches what was tested, as powder" x={960} y={30} genislik={560} boyut={90} />
      <Baslik t={t} bas={K(2, "pleasant habit")} bitis={K(2, "not a shield") - 0.3} metin="A PLEASANT HABIT" x={960} y={90} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "not a shield")} metin="NOT A SHIELD AGAINST DEMENTIA" x={960} y={90} boyut={80} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S63;
