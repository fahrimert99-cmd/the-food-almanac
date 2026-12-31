// Sahne 2 — iki kâse ve çay: her siyah şeker aynı değil, bazı çaylar da riskli olabilir.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "black candy")} capa={[1400, 660]} konum={[1660, 440]} metin="BLACK CANDY" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "some teas")} capa={[1100, 380]} konum={[1520, 250]} metin="SOME TEAS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "not every")} satirlar={["NOT EVERY", "BLACK CANDY"]} x={80} y={160} boyut={96} />
      <Not t={t} bas={K(0, "risk")} metin="carries that risk" x={84} y={340} boyut={40} agirlik={800} />
      <Ikon t={t} bas={K(0, "suspect")} ad="soru" x={1760} y={250} boyut={96} zemin={RENK.mercan} />
    </>
  );
};

export default S02;
