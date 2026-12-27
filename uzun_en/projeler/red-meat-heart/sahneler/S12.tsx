import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Terazi: biftek ve sosis kefeleri, rakamlar sağda
const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(1, "fresh red meat")} capa={[280, 600]} konum={[300, 190]} metin="FRESH RED MEAT" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "Processed meat")} capa={[1030, 640]} konum={[1050, 190]} metin="PROCESSED MEAT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2023 review")} />}
      <Not t={t} bas={K(0, "agreed on the direction")} metin="Same direction" x={1560} y={190} hiza="orta" boyut={40} agirlik={800} />
      <BaslikBlok t={t} bas={K(2, "half that amount")} satirlar={s.meta.baslik!.satirlar} x={1860} y={310} boyut={88} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "11 percent")} vurgu="+11%" not="per 3.5 oz a day" x={1390} y={560} genislik={330} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "26 percent")} vurgu="+26%" not="from half that amount" x={1735} y={560} genislik={330} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "cardiovascular risk")} metin="higher cardiovascular risk" x={1560} y={790} hiza="orta" boyut={34} />
    </>
  );
};
export default S12;
