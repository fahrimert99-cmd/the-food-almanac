// Sahne 49 — tat testi: yüksek oranlarda fark edildi, ama az kişi acılıktan yakındı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYas = K(1, "The volunteers");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "33")} capa={[720, 640]} konum={[520, 520]} metin="TEST RICE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "33")} metin="33% AND 50%" x={90} y={150} boyut={100} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "tell a difference")} metin="A DIFFERENCE NOTICED" x={94} y={258} boyut={58} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "fewer than one in ten")} bitis={tYas - 0.2} vurgu="<1 IN 10" not="blamed bitterness or metallic taste"
        x={1650} y={190} genislik={420} boyut={96} />
      <VurguRozet t={t} bas={K(1, "41")} vurgu="≈ 41" not="average age of volunteers" x={1650} y={190} genislik={420} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "your tongue")} metin="Your tongue may differ." x={1650} y={420} hiza="orta" boyut={36} agirlik={800} genislik={440} />
    </>
  );
};

export default S49;
