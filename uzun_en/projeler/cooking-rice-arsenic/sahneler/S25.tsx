// Sahne 25 — 2024 takip çalışması: bu yöntem ile bol su karşılaştırması.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 35, 1820])}>
        <Etiket t={t} bas={K(1, "this method")} capa={[1330, 560]} konum={[1360, 260]} metin="PARBOIL + ABSORB" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "plain extra water")} capa={[570, 540]} konum={[520, 260]} metin="PLAIN EXTRA WATER" renk={RENK.altin} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(1, "2024")} metin="2024 FOLLOW-UP" x={960} y={96} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "same lab")} metin="Same lab" x={1420} y={76} boyut={32} hiza="orta" genislik={300} />
      <Ikon t={t} bas={K(1, "compared")} ad="soru" x={960} y={560} boyut={110} zemin={RENK.lacivert} />
    </>
  );
};

export default S25;
