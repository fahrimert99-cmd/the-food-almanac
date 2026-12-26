// Sahne 30 — pektin türü ve eczacı uyarısı: solda başlıklar, nesnelerde etiketler.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(1, "fiber product")} capa={[520, 640]} konum={[220, 560]} metin="FIBER PRODUCT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "pharmacist")} capa={[1140, 500]} konum={[1610, 340]} metin="ASK YOUR PHARMACIST" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "type of pectin")} bitis={cik} metin="PECTIN TYPE" x={60} y={230} boyut={86} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "made a difference")} bitis={cik} metin="made a difference in that trial" x={64} y={300} boyut={34} genislik={460} />
      <Ikon t={t} bas={K(1, "daily medicines") - 0.05} ad="uyari" x={280} y={190} boyut={104} zemin={RENK.altin} />
      <Baslik t={t} bas={K(1, "daily medicines")} metin="DAILY MEDICINES?" x={280} y={300} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "daily medicines") + 0.2} metin="Especially then, ask first." x={280} y={348} boyut={30} hiza="orta" genislik={460} />
    </>
  );
};

export default S30;
