// Sahne 9 — kolanın iki bileşeni: fosforik asit ve kafein.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAsit = K(1, "phosphoric acid"), tKaf = K(1, "caffeine");
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [20, 60, 1780])}>
        <Etiket t={t} bas={K(0, "Cola")} capa={[400, 330]} konum={[820, 230]} metin="COLA" renk={RENK.altin} />
        <Etiket t={t} bas={tAsit} capa={[730, 790]} konum={[1210, 690]} metin="PHOSPHORIC ACID" renk={RENK.mercan} />
        <Etiket t={t} bas={tKaf} capa={[940, 925]} konum={[1250, 860]} metin="CAFFEINE" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "two ingredients")} satirlar={s.meta.baslik!.satirlar} x={1860} y={300} boyut={90} hiza="sag" />
    </>
  );
};

export default S09;
