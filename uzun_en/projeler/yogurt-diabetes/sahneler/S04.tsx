// Sahne 4 — kanal adı, ardından "o kapta ne var?".
import React from "react";
import { BaslikBlok, Etiket, Kamera, MARKA, Panel, RENK, SP, eout, ikiSatir, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoru = K(1, "what's actually");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1760])}>
        <Etiket t={t} bas={K(1, "cup")} capa={[720, 600]} konum={[300, 440]} metin="YOGURT" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={680} />
      <BaslikBlok t={t} bas={K(0, "The Food")} bitis={tSoru - 0.35} satirlar={ikiSatir(MARKA.ad.toUpperCase(), 10)} x={1860} y={430} boyut={110} hiza="sag" />
      <BaslikBlok t={t} bas={tSoru} satirlar={["WHAT'S IN", "THAT CUP?"]} x={1860} y={430} boyut={110} hiza="sag" />
    </>
  );
};

// kanal adı başlıkta olduğu için filigran gizli
export const ayar = { filigran: false };

export default S04;
