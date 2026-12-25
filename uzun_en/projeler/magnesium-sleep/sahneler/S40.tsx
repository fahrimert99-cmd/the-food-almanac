// Sahne 40 — üç besin: sağda başlık ve 218 MG, kaselerde etiketler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1780])}>
        <Etiket t={t} bas={K(1, "almonds")} capa={[335, 520]} konum={[335, 330]} metin="ALMONDS · 1 OZ" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "spinach")} capa={[790, 535]} konum={[730, 330]} metin="SPINACH · ½ CUP" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "black")} capa={[1025, 540]} konum={[870, 880]} metin="BLACK BEANS · ½ CUP" renk={RENK.lacivert} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0, 0.6))} genislik={820} opak={0.97} />
      <BaslikBlok t={t} bas={K(0, "adds") - 0.2} satirlar={["THREE", "FOODS"]} x={1850} y={230} boyut={110} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "218")} vurgu="218 MG" not="of magnesium" x={1650} y={460} genislik={400} />
      <Not t={t} bas={K(1, "before")} metin="before anything else you eat that day" x={1850} y={690} hiza="sag" genislik={470} boyut={36} />
    </>
  );
};

export default S40;
