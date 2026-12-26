// Sahne 49: diyabet, böbrek hastalığı, ilaç — önce sor.
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 50, 1780])} />
      <VurguRozet t={t} bas={0} vurgu="4" x={1210} y={110} genislik={130} boyut={90} renk={RENK.koyuYesil} />
      <Liste t={t} x={1145} y={290} aralik={100} boyut={42} genislik={720} isaret="nokta" ogeler={[
        { bas: K(1, "diabetes"), metin: "Diabetes", renk: RENK.altin },
        { bas: K(1, "kidney disease"), metin: "Kidney disease", renk: RENK.altin },
        { bas: K(1, "daily medicines"), metin: "Daily medicines", renk: RENK.altin },
      ]} />
      <BaslikBlok t={t} bas={K(1, "ask your")} satirlar={s.meta.baslik!.satirlar} x={1145} y={660} boyut={120} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "doctor")} metin="YOUR DOCTOR OR PHARMACIST" x={1148} y={745} boyut={38} agirlik={800} />
      <Not t={t} bas={K(1, "before making")} metin="Before juice becomes a habit" x={1148} y={810} boyut={34} />
    </>
  );
};

export default S49;
