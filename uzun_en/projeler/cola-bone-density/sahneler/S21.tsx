// Sahne 21 — diyet kolada da benzer tablo.
import React from "react";
import { Etiket, Ikon, Kamera, BaslikBlok, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 40, 1860], [0, 70, 1780])}>
        <Etiket t={t} bas={K(0, "diet cola")} capa={[380, 400]} konum={[380, 180]} metin="DIET COLA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "sugar")} capa={[990, 780]} konum={[1130, 640]} metin="SUGAR" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "similar")} satirlar={b.satirlar} x={1290} y={260} boyut={108} />
      <Ikon t={t} bas={K(1, "did not")} ad="carpi" x={1340} y={560} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "did not")} metin="No sugar, same link" x={1410} y={536} boyut={38} agirlik={800} />
      <Not t={t} bas={K(1, "lower hip")} metin="Lower hip bone density in women" x={1290} y={680} boyut={44} genislik={520} />
    </>
  );
};

export default S21;
