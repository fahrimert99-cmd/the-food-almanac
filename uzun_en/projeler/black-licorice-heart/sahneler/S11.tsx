// Sahne 11 — FDA: tıp dergileri 40 yaş üstünde sorunlarla ilişkilendirmiş.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1800])}>
        <Etiket t={t} bas={K(0, "medical journals")} capa={[600, 300]} konum={[260, 200]} metin="MEDICAL JOURNALS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "black licorice")} capa={[1110, 780]} konum={[660, 920]} metin="BLACK LICORICE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="U.S. Food and Drug Administration" bas={K(0, "FDA")} />
      <BaslikBlok t={t} bas={K(0, "people over 40") - 0.3} satirlar={["WHY AGE 40?"]} x={1520} y={220} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "over 40")} vurgu="40+" not="health problems linked" x={1520} y={300} genislik={420} />
      <Not t={t} bas={K(0, "some of whom")} metin="Some already had:" x={1360} y={555} boyut={32} agirlik={800} />
      <Liste t={t} x={1360} y={620} aralik={84} boyut={36} isaret="nokta" genislik={560} ogeler={[
        { bas: K(0, "heart disease"), metin: "Heart disease", renk: RENK.mercan },
        { bas: K(0, "high blood pressure"), metin: "High blood pressure", renk: RENK.mercan },
        { bas: K(0, "or both"), metin: "Or both", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S11;
