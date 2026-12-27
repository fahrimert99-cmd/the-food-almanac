import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Suçlama: fazla omega-6 → iltihap → kronik hastalık (eleştirenlerin iddiası)
const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 60, 1770])}>
        <Etiket t={t} bas={K(0, "omega-6")} capa={[330, 700]} konum={[230, 180]} metin="OMEGA-6" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "omega-3")} capa={[905, 630]} konum={[1000, 180]} metin="OMEGA-3" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "omega-6")} satirlar={m.satirlar} x={1480} y={190} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "linoleic")} metin="mainly linoleic acid" x={1480} y={392} boyut={40} hiza="orta" />
      <Not t={t} bas={K(1, "Critics")} metin="CRITICS SAY" x={1200} y={510} boyut={30} renk={RENK.mercan} agirlik={800} />
      <Liste t={t} x={1200} y={580} aralik={100} boyut={38} isaret="nokta" genislik={680} ogeler={[
        { bas: K(1, "too much"), metin: "Too much omega-6", renk: RENK.altin },
        { bas: K(1, "inflammation"), metin: "Fuels inflammation", renk: RENK.mercan },
        { bas: K(1, "chronic"), metin: "Fuels chronic disease", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S06;
