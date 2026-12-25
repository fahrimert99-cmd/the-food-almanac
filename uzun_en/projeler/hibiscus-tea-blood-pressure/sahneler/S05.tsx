// Sahne 5 — demliğe giren kurutulmuş çanak yaprak.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKap = K(1, "goes into");
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <Etiket t={t} bas={K(1, "dried calyx")} capa={[640, 400]} konum={[270, 360]} metin="DRIED CALYX" renk={RENK.mercan} boyut={36} />
        <Etiket t={t} bas={K(1, "fleshy red cup")} capa={[1330, 610]} konum={[1620, 360]} metin="FLESHY RED CUP" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "roselle")} bitis={tKap - 0.1} metin="ROSELLE" x={960} y={150} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tKap} metin="WHAT GOES IN THE POT" x={960} y={150} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "holds the flower")} metin="it holds the flower" x={1630} y={820} boyut={38} hiza="orta" genislik={460} agirlik={800} />
    </>
  );
};

export default S05;
