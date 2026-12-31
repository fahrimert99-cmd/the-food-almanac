// Sahne 3 — videonun vaadi: neyi ısıtmamalı, ucuz alternatifler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "swaps")} capa={[340, 720]} konum={[340, 920]} metin="GLASS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "help")} capa={[1550, 720]} konum={[1550, 920]} metin="CERAMIC" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "what not")} metin="WHAT NOT TO HEAT" x={960} y={200} boyut={120} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "cheap swaps")} metin="+ CHEAP SWAPS" x={960} y={360} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
