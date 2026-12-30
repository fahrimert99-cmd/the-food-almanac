// Sahne 23 — sihir yok: protein açığını doldurur; sırada tuz için etiket ifadesi.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEtiket = K(2, "one label phrase");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [30, 20, 1850], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "protein gap")} capa={[850, 370]} renk={RENK.yesil} konum={[300, 620]} metin="FILLS A PROTEIN GAP" bitis={tEtiket - 0.2} />
        <Etiket t={t} bas={tEtiket} capa={[860, 700]} renk={RENK.yesil} konum={[300, 620]} metin="CHECK THE LABEL" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "nothing magic")} satirlar={["NOTHING", "MAGIC"]} x={70} y={180} boyut={100} />
      <Ikon t={t} bas={tEtiket} ad="soru" x={1710} y={300} boyut={130} zemin={RENK.altin} />
      <Not t={t} bas={tEtiket + 0.15} metin="ONE LABEL PHRASE" x={1710} y={390} boyut={32} hiza="orta" genislik={340} agirlik={800} />
      <VurguRozet t={t} bas={K(2, "more than half")} vurgu="> HALF" not="less salt" x={1710} y={500} boyut={84} genislik={330} />
    </>
  );
};

export default S23;
