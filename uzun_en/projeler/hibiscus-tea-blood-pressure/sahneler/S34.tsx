// Sahne 34 — ilaçla karşılaştırma: fark bulunmaması eşdeğerlik kanıtı değil.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])}>
        <Etiket t={t} bas={K(0, "hibiscus")} capa={[640, 700]} konum={[240, 420]} metin="HIBISCUS TEA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "blood pressure drugs")} capa={[1310, 640]} konum={[1640, 420]} metin="BP DRUGS" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "no clear difference")} bitis={c[1].bas - 0.1} metin="NO CLEAR DIFFERENCE" x={960} y={190} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "not proof")} metin="NOT PROOF IT WORKS AS WELL" x={960} y={180} boyut={84} renk={RENK.mercan} hiza="orta" />
      <AdimAkisi t={t} x={960} y={290} boyut={32} numarali={false} adimlar={[
        { bas: K(2, "few"), metin: "FEW COMPARISONS", renk: RENK.altin },
        { bas: K(2, "very inconsistent"), metin: "VERY INCONSISTENT", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S34;
