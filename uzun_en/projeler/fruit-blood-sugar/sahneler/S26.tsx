// Sahne 26 — sınırsız değil; günde bir iki tam meyve plana sığar; karbonhidrat olarak say.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["WHOLE FRUIT", "CAN FIT"];
  const g2 = K(1, "suggests") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(1, "whole fruit")} metin="WHOLE FRUIT" capa={[870, 470]} konum={[900, 190]} renk={RENK.koyuYesil} />
      </Kamera>
      <Ikon t={t} bas={K(0, "unlimited")} bitis={g2} ad="carpi" x={1430} y={360} boyut={150} zemin={RENK.mercan} />
      <Not t={t} bas={K(0, "unlimited") + 0.15} bitis={g2} metin="NOT UNLIMITED" x={1430} y={470} boyut={52} agirlik={800} hiza="orta" genislik={700} />
      <BaslikBlok t={t} bas={K(1, "whole fruit")} satirlar={b} x={1430} y={270} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "couple")} vurgu="A COUPLE" not="pieces a day" x={1430} y={470} boyut={76} genislik={420} renk={RENK.yesil} />
      <KaynakEtiketi t={t} bas={K(2, "American")} metin="American Diabetes Association" />
      <Liste t={t} x={1210} y={720} boyut={40} isaret="onay" genislik={660} ogeler={[
        { bas: K(2, "count it"), metin: "COUNT IT AS CARBS" },
      ]} />
    </>
  );
};

export default S26;
