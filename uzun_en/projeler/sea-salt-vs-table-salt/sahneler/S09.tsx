// Sahne 9 — iri pul kristaller arasında daha çok boşluk.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "Large, flaky")} capa={[710, 660]} konum={[1180, 850]} metin="LARGE FLAKES" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "empty space")} capa={[375, 660]} konum={[290, 230]} metin="FINE SALT" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "more empty space") - 0.2} satirlar={s.meta.baslik!.satirlar} x={1840} y={250} boyut={104} hiza="sag" />
      <Liste t={t} x={1210} y={480} aralik={92} boyut={36} isaret="nokta" genislik={680} ogeler={[
        { bas: K(1, "Fewer of them"), metin: "FEWER PER TEASPOON", renk: RENK.altin },
        { bas: K(1, "weigh less"), metin: "LESS WEIGHT", renk: RENK.altin },
        { bas: K(1, "less sodium"), metin: "LESS SODIUM", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S09;
