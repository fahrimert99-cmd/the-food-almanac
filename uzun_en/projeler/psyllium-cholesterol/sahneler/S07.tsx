import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = s.meta.baslik!.satirlar;
  const tBekle = K(1, "short while");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1850])}>
        <Etiket t={t} bas={K(0, "Stir")} capa={[380, 600]} konum={[330, 190]} metin="STIRRED INTO WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "soft")} capa={[870, 640]} konum={[760, 150]} metin="SOFT, SLIPPERY GEL" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} taraf="sag" genislik={640} />
      <Baslik t={t} bas={K(0, "water")} metin={satir[0]} x={1590} y={290} boyut={116} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "thickens")} metin={satir[1]} x={1590} y={430} boyut={116} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tBekle} ad="saat" x={1590} y={580} boyut={104} zemin={RENK.altin} />
      <Baslik t={t} bas={tBekle} metin="WITHIN A SHORT WHILE" x={1590} y={680} boyut={28} hiza="orta" renk={RENK.lacivert} font="inter" agirlik={800} />
    </>
  );
};

export default S07;
