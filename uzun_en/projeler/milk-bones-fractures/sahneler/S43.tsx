// Sahne 43 — laktoz ve 1 bardak ≈ 12 g.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 10, 1880], [30, 60, 1740])}>
        <Etiket t={t} bas={K(0, "Lactose")} bitis={K(1, "According")} capa={[850, 1080 - 290]} konum={[1250, 790]} metin="LACTOSE: MILK SUGAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "one cup")} capa={[660, 520]} konum={[980, 560]} metin="ABOUT ONE CUP" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "National Institutes")} metin="National Institutes of Health" y={36} />
      <Baslik t={t} bas={K(1, "many people")} metin="MANY PEOPLE CAN HANDLE" x={1400} y={250} boyut={52} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "12 grams")} vurgu="≈ 12 g" not="of lactose" x={1400} y={310} genislik={480} boyut={150} />
      <Baslik t={t} bas={K(1, "one cup")} metin={`${b?.vurgu ?? "1 CUP"}: ${b?.satirlar[0] ?? "OFTEN FINE"}`} x={1400} y={650} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S43;
