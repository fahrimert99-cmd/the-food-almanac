// Sahne 17 — kuruyemiş: daha az kesin sonuç; mısırda bağlantı yok.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tKur = K(0, "nut eaters"), tSayi = K(0, "20 percent"), tRisk = K(0, "lower risk");
  const tAz = K(1, "less certain"), tSans = K(1, "could have been chance");
  const tMisir = K(2, "Corn"), tBag = K(2, "no link");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 30, 1890])}>
        <Etiket t={t} bas={tKur} capa={[360, 480]} konum={[300, 230]} renk={RENK.altin} metin="NUTS" />
        <Etiket t={t} bas={tMisir} capa={[900, 540]} konum={[1010, 280]} renk={RENK.altin} metin="CORN" />
      </Kamera>
      <Baslik t={t} bas={tKur} metin={b?.satirlar[0] ?? "NUTS"} x={1560} y={200} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={tSayi} vurgu={b?.vurgu ?? "–20%"} x={1560} y={290} genislik={440} boyut={140} />
      <Not t={t} bas={tRisk} metin="LOWER RISK" x={1560} y={510} hiza="orta" genislik={500} boyut={34} agirlik={800} />
      <Ikon t={t} bas={tAz} ad="soru" x={1350} y={632} boyut={88} zemin={RENK.altin} />
      <Not t={t} bas={tAz} metin="LESS CERTAIN" x={1420} y={590} boyut={38} agirlik={800} />
      <Not t={t} bas={tSans} metin="could be chance" x={1420} y={642} boyut={34} />
      <Ikon t={t} bas={tBag} ad="carpi" x={1350} y={800} boyut={88} zemin={RENK.lacivert} />
      <Not t={t} bas={tMisir} metin="CORN" x={1420} y={758} boyut={38} agirlik={800} />
      <Not t={t} bas={tBag} metin="no link either way" x={1420} y={810} boyut={34} />
    </>
  );
};

export default S17;
