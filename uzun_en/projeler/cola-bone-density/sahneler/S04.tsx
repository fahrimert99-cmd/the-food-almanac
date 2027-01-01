// Sahne 4 — kanal tanıtımı, sonra "kola neden şüpheli?"
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, MARKA, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const soru = K(1, "why");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(1, "cola")} capa={[1245, 500]} konum={[1680, 420]} metin="THE SUSPECT" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.5))} taraf="sol" genislik={900} opak={0.6} />
      <Baslik t={t} bas={K(0, "The Food")} bitis={soru - 0.2} metin={MARKA.filigran} x={70} y={300} boyut={72} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={soru} metin="WHY WAS COLA" x={70} y={220} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "suspected")} metin="SUSPECTED?" x={70} y={335} boyut={92} renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "first place")} ad="soru" x={650} y={335} boyut={100} zemin={RENK.altin} />
    </>
  );
};

export default S04;
