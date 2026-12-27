// Sahne 29 — avokado yine de biraz ek katkı sağladı; olası açıklama lif ve bitki bileşikleri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(0, "avocado")} bitis={K(1, "fiber")} capa={[570, 620]} konum={[940, 600]} metin="AVOCADO" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "fiber")} capa={[870, 340]} konum={[900, 560]} metin="FIBER" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "plant compounds")} capa={[250, 260]} konum={[330, 80]} metin="PLANT COMPOUNDS" renk={RENK.koyuYesil} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "still added")} satirlar={["A LITTLE", "EXTRA"]} x={1500} y={210} boyut={124} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "5 points")} vurgu="≈ 5" not="mg/dL more than the matched diet" x={1500} y={440} genislik={520} boyut={150}
        renk={RENK.yesil} />
      <Not t={t} bas={K(1, "might help")} metin="A possible explanation, suggested by the researchers" x={1500} y={750} hiza="orta"
        genislik={560} boyut={34} />
    </>
  );
};

export default S29;
