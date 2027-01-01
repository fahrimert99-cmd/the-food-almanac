import React from "react";
import { BaslikBlok, Baslik, GorselKart, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])} />
      <BaslikBlok t={t} bas={K(0, "But")} satirlar={s.meta.baslik!.satirlar} x={1420} y={200} boyut={128} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <GorselKart t={t} bas={K(0, "only drink")} gorsel="tam/01" kirp={[200, 130, 920, 670]} x={1190} y={645} w={360} h={270} aci={-2}
        etiket="SHAKE ONLY" />
      <Ikon t={t} bas={K(0, "muscle")} ad="carpi" x={1625} y={535} boyut={110} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(0, "muscle")} metin="MUSCLE OFTEN" x={1625} y={670} boyut={58} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "doesn't follow")} metin="DOESN'T FOLLOW" x={1625} y={750} boyut={58} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S02;
