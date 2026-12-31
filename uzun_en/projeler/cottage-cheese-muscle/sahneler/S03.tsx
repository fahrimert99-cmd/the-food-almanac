// Sahne 3 — kâseye yakın plan; "bir kap gerçekte ne verir?" sorusu.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" sinirla={false} pencere={kameraYolu(t, s.sure, [400, 90, 1660], [430, 110, 1600])}>
        <Etiket t={t} bas={0.3} capa={[1190, 800]} konum={[1640, 740]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "one cup")} metin="ONE CUP" x={1840} y={270} boyut={150} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "really gives")} metin="WHAT'S IN IT?" x={1840} y={420} boyut={84} hiza="sag" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(0, "really gives") + 0.25} ad="soru" x={1760} y={560} zemin={RENK.altin} boyut={110} />
    </>
  );
};

export default S03;
