// Sahne 6 — potasyum klorür de tuzlu; daha az sodyum
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(1, "less sodium");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [20, 60, 1780])}>
        <Etiket t={t} bas={K(0, "Potassium chloride")} capa={[750, 480]} konum={[870, 250]} metin="POTASSIUM CHLORIDE" renk={RENK.yesil} boyut={28} />
        <Etiket t={t} bas={K(0, "salty")} capa={[390, 480]} konum={[300, 250]} metin="TASTES SALTY" renk={RENK.altin} boyut={28} />
      </Kamera>
      <Not t={t} bas={K(1, "seasoned")} bitis={tAz - 0.2} metin="FOOD STILL GETS SEASONED" x={1500} y={450} genislik={700} hiza="orta" boyut={36} agirlik={800} />
      <BaslikBlok t={t} bas={tAz} satirlar={s.meta.baslik!.satirlar} x={1500} y={320} boyut={140} hiza="orta" />
      <Not t={t} bas={K(1, "too much")} metin="when we get too much" x={1500} y={710} genislik={700} hiza="orta" boyut={30} />
      <AdimAkisi t={t} x={1500} y={640} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "the mineral"), metin: "SODIUM", renk: RENK.mercan },
        { bas: K(1, "blood pressure"), metin: "BLOOD PRESSURE ↑", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S06;
