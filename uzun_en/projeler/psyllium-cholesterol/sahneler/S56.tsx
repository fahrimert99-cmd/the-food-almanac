// Sahne 56 — güvenli kullanım özeti: kontrol listesi.
import React from "react";
import { BaslikBlok, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 10, 1920], [0, 40, 1830])} />
      <BaslikBlok t={t} bas={K(0, "full glass")} satirlar={m.baslik!.satirlar} x={1260} y={170} boyut={90} />
      <Liste t={t} x={1260} y={360} aralik={112} boyut={34} genislik={620} isaret="onay" ogeler={[
        { bas: K(0, "Take every"), metin: "Full glass with every dose" },
        { bas: K(0, "build up"), metin: "Build up slowly" },
        { bas: K(0, "keep it apart"), metin: "Apart from medicines" },
        { bas: K(0, "ask your"), metin: "Ask your doctor or pharmacist" },
      ]} />
      <Not t={t} bas={K(1, "Keep taking")} metin="Keep taking what you've been prescribed" x={1260} y={830} boyut={36} genislik={600} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S56;
