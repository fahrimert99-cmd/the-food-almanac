import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// İki yığın: önce karşılaştırma, sonra sofra tuzundaki "bir şey"
const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBut = K(1, "But table salt");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "white table salt")} capa={[1290, 500]} konum={[1530, 290]} metin="TABLE SALT" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "tested beside them")} capa={[640, 490]} konum={[320, 290]} metin="PINK SALT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "only a little more")} bitis={tBut - 0.15} metin="A LITTLE MORE SODIUM" x={960} y={150} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "often holds something")} metin="ONE THING EXTRA?" x={960} y={150} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "something")} ad="soru" x={1300} y={335} boyut={120} zemin={RENK.altin} />
      <Baslik t={t} bas={K(1, "fancy jar lacks")} metin="MISSING FROM THE FANCY JAR" x={960} y={228} boyut={34} hiza="orta" renk={RENK.lacivert} font="inter" aralik={4} />
    </>
  );
};

export default S02;
