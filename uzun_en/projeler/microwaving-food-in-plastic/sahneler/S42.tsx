// Sahne 42 — melamin: ~6 kat, mikrodalgada ısıtma.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFda = K(1, "Food and Drug");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "melamine dinnerware")} capa={[560, 800]} konum={[900, 865]} metin="MELAMINE DINNERWARE" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "six times")} vurgu="≈ 6×" not="more melamine in urine" x={1500} y={300} genislik={520} boyut={150}
        bitis={tFda - 0.1} />
      <BaslikBlok t={t} bas={tFda + 0.2} satirlar={s.meta.baslik!.satirlar} x={1500} y={270} boyut={104} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Liste t={t} x={1240} y={500} aralik={104} boyut={34} genislik={690} isaret="nokta" ogeler={[
        { bas: K(1, "advises against"), metin: "FDA advises against it", renk: RENK.mercan },
        { bas: K(2, "one brand"), metin: "Only one brand tested", renk: RENK.altin },
        { bas: K(2, "health"), metin: "Health meaning unclear", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S42;
