import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 10: kalıp peynirden besin etiketleri sağa açılır.
const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tYargi = c[2].bas - 0.2;
  const cikis = tYargi;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [40, 30, 1800])}>
        <Etiket t={t} bas={K(1, "protein")} bitis={cikis} capa={[720, 330]} konum={[1340, 410]} metin="PROTEIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "calcium")} bitis={cikis} capa={[780, 440]} konum={[1340, 520]} metin="CALCIUM" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "phosphorus")} bitis={cikis} capa={[760, 540]} konum={[1340, 630]} metin="PHOSPHORUS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "bacteria")} bitis={cikis} capa={[640, 610]} konum={[1400, 740]} metin="BACTERIA / ENZYMES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "more than")} bitis={cikis} metin="MORE THAN FAT" x={1400} y={210} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "one structure")} bitis={cikis} metin="all packed in one structure" x={1400} y={840} hiza="orta" boyut={38} genislik={700} renk={RENK.koyuYesil} agirlik={800} />
      <Baslik t={t} bas={K(2, "single nutrient")} metin="ONE NUTRIENT" x={1400} y={350} boyut={108} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "part of the story")} metin="NOT THE WHOLE STORY" x={1400} y={480} boyut={88} hiza="orta" renk={RENK.mercan} />
      <Ikon t={t} bas={K(3, "tested")} ad="soru" x={1190} y={680} zemin={RENK.altin} />
      <Baslik t={t} bas={K(3, "tested")} metin="TESTABLE" x={1270} y={682} boyut={88} renk={RENK.koyuYesil} />
    </>
  );
};

export default S10;
