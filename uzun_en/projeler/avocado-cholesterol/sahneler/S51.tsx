// Sahne 51 — 2. alışkanlık: peynir, pastırma, sosun yerine avokado.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, VurguRozet } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "avocado slices")} capa={[640, 420]} konum={[1100, 190]} metin="AVOCADO SLICES" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "Two")} vurgu="2" x={1150} y={620} genislik={150} boyut={88} bitis={K(1, "some of") } />
      <Baslik t={t} bas={K(1, "in place of")} metin="IN PLACE OF," x={1860} y={260} boyut={92} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "not on top")} metin="NOT ON TOP" x={1860} y={364} boyut={92} hiza="sag" renk={RENK.koyuYesil} />
      <Liste t={t} x={1240} y={520} isaret="nokta" boyut={38} genislik={620} ogeler={[
        { bas: K(1, "cheese"), metin: "Less cheese", renk: RENK.altin },
        { bas: K(1, "bacon"), metin: "Less bacon", renk: RENK.mercan },
        { bas: K(1, "creamy dressing"), metin: "Less creamy dressing", renk: RENK.koyuYesil },
      ]} />
      <VurguRozet t={t} bas={K(1, "not on top")} vurgu="SWAP" not="not extra" x={1500} y={790} genislik={360} boyut={80} />
    </>
  );
};

export default S51;
