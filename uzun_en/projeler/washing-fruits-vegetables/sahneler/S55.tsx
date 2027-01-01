// Sahne 55 — bağışıklığı zayıf olanlar: çiğ gıdalarda ek önlem için doktora sor.
import React from "react";
import {
  BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani,
} from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])} />
      <Not t={t} bas={K(0, "immune system")} metin="WEAKENED IMMUNE SYSTEM?" x={1160} y={190} boyut={40} agirlik={800}
        renk={RENK.koyuYesil} />
      <Liste t={t} x={1160} y={270} boyut={34} aralik={72} genislik={680} isaret="nokta" ogeler={[
        { bas: K(0, "illness"), metin: "BY ILLNESS", renk: RENK.altin },
        { bas: K(0, "medicines"), metin: "BY MEDICINES", renk: RENK.altin },
      ]} />
      <BaslikBlok t={t} bas={K(0, "ask your doctor")} satirlar={s.meta.baslik!.satirlar} x={1160} y={530} boyut={110} />
      <Ikon t={t} bas={K(0, "doctor") + 0.2} ad="soru" x={1740} y={595} boyut={104} zemin={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "extra precautions")} metin="Extra precautions with raw foods?" x={1164} y={730} boyut={36}
        genislik={640} />
    </>
  );
};

export default S55;
