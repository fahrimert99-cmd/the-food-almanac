// Sahne 58 — sirke: çalışmalar uyuşmuyor; karbonat: elmada yüzey kalıntısı, uzun bekletme.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Vinegar")} bitis={son} capa={[700, 520]} konum={[330, 420]} metin="VINEGAR" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "some greens")} bitis={son} capa={[1390, 310]} konum={[1640, 200]} metin="SOME GREENS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "Baking soda")} capa={[600, 720]} konum={[290, 540]} metin="BAKING SODA" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "apples")} capa={[1390, 640]} konum={[1700, 740]} metin="APPLES" renk={RENK.koyuYesil} />
      </Kamera>
      <Not t={t} bas={K(0, "may lower germs")} bitis={son} metin="May lower germs at higher strengths" x={70} y={170} genislik={500} boyut={38} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "studies")} bitis={son} satirlar={["STUDIES", "DISAGREE"]} x={1850} y={640} hiza="sag" boyut={78}
        renkler={[RENK.lacivert, RENK.mercan]} />
      <BaslikBlok t={t} bas={K(1, "lift surface")} satirlar={["SURFACE", "RESIDUE"]} x={80} y={220} boyut={96} />
      <Ikon t={t} bas={K(1, "long soak")} ad="saat" x={1440} y={200} boyut={100} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "long soak")} satirlar={["LONG SOAK"]} x={1520} y={200} boyut={64} />
    </>
  );
};

export default S58;
