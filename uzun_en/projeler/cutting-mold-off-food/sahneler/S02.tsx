// Sahne 2: sert peynir ile yumuşak peynir; belirleyici doku.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDoku = K(1, "texture");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [130, 70, 1660])}>
        <Etiket t={t} bas={K(0, "some cheeses")} bitis={c[1].bas - 0.1} capa={[620, 360]} konum={[330, 170]} metin="SOME CHEESES" renk={RENK.altin} />
        <Ikon t={t} bas={K(0, "considered fine")} ad="onay" bitis={c[1].bas - 0.1} x={930} y={300} boyut={120} />
        <Etiket t={t} bas={tDoku} capa={[520, 620]} konum={[280, 850]} metin="FIRM" renk={RENK.yesil} boyut={38} />
        <Etiket t={t} bas={tDoku + 0.25} capa={[1260, 450]} konum={[1610, 290]} metin="SOFT" renk={RENK.mercan} boyut={38} />
      </Kamera>
      <Baslik t={t} bas={K(0, "trimming")} bitis={c[1].bas - 0.1} metin="TRIMMING: FINE" x={960} y={115} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={c[1].bas} metin="WHAT DECIDES IT?" x={960} y={48} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={6} />
      <Baslik t={t} bas={tDoku - 0.05} metin="TEXTURE" x={960} y={128} boyut={96} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S02;
