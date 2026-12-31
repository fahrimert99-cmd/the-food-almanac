import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Raf: önce hangi tuz, sonra sodyum nerede saklanıyor
const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNerede = K(0, "where most");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [80, 40, 1760])}>
        <Etiket t={t} bas={K(0, "which salt")} bitis={tNerede - 0.1} capa={[480, 560]} konum={[210, 320]} metin="TABLE SALT?" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "suits")} bitis={tNerede - 0.1} capa={[800, 560]} konum={[700, 240]} metin="PINK SALT?" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "which salt") - 0.1} bitis={tNerede - 0.15} metin="WHICH SALT FOR YOU?" x={960} y={130} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tNerede} metin="WHERE SODIUM HIDES" x={960} y={130} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(0, "sodium")} ad="soru" x={1140} y={320} boyut={120} zemin={RENK.mercan} />
      <Ikon t={t} bas={K(0, "hides")} ad="soru" x={1470} y={440} boyut={120} zemin={RENK.mercan} />
    </>
  );
};

export default S03;
