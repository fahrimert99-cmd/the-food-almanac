// Eczacıya sor: götürülecekler listesi, soru ve reçete uyarısı (sağ boş alan).
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tStop = K(1, "Do not");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 40, 1880], [20, 40, 1800])}>
        <Etiket t={t} bas={K(0, "bring")} capa={[500, 520]} konum={[800, 200]} metin="BRING IT ALL" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "pharmacist") - 0.2} satirlar={s.meta.baslik!.satirlar} x={1210} y={190} boyut={104} />
      <Liste t={t} x={1210} y={390} aralik={74} boyut={38} isaret="onay" genislik={640} ogeler={[
        { bas: K(0, "medicine"), metin: "Every medicine" },
        { bas: K(0, "vitamin"), metin: "Every vitamin" },
        { bas: K(0, "herbal"), metin: "Every herbal product" },
      ]} />
      <Not t={t} bas={K(0, "is it safe")} metin="“Is it safe to drink with this?”" x={1210} y={630} boyut={42} agirlik={800} renk={RENK.koyuYesil} genislik={650} />
      <Ikon t={t} bas={tStop} ad="uyari" x={1272} y={815} zemin={RENK.mercan} />
      <Not t={t} bas={tStop + 0.2} metin="Don't stop or change a prescription on your own" x={1342} y={775} boyut={32} agirlik={800} genislik={540} />
    </>
  );
};

export default S42;
