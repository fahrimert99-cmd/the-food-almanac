// Sahne 36 — tansiyon ölçümlerine göre gruplar; en yüksek grup 160/100+, yaklaşık 1.800 kişi.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(1, "The highest");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 45, 1830])}>
        <Etiket t={t} bas={K(0, "readings")} capa={[360, 520]} konum={[300, 230]} metin="BLOOD PRESSURE CUFF" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "grouped")} satirlar={["GROUPED BY", "READINGS"]} x={1500} y={390} boyut={96} hiza="orta"
        bitis={iki - 0.2} />
      <Baslik t={t} bas={iki} metin="HIGHEST GROUP" x={1500} y={230} boyut={38} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <BaslikBlok t={t} bas={K(1, "160")} satirlar={s.meta.baslik!.satirlar} x={1500} y={360} boyut={150} hiza="orta"
        renkler={[RENK.mercan, RENK.lacivert]} />
      <Not t={t} bas={K(1, "over")} metin="blood pressure reading" x={1500} y={620} hiza="orta" genislik={560} boyut={32} />
      <VurguRozet t={t} bas={K(1, "1,800")} vurgu="≈1,800" not="people" x={1500} y={710} genislik={460} />
    </>
  );
};

export default S36;
