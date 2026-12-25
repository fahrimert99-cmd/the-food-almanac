// Sahne 2: iki tabak = magnezyum ve sahte hap, fark yok
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYok = K(0, "no better");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "it did")} capa={[560, 800]} konum={[330, 480]} metin="MAGNESIUM" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "dummy pill")} capa={[1360, 800]} konum={[1610, 480]} metin="DUMMY PILL" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "bigger trial")} metin="A BIGGER TRIAL" x={80} y={150} boyut={84} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "not part")} metin="not part of the 17-minute figure" x={84} y={215} boyut={32} />
      <Baslik t={t} bas={tYok} metin="NO BETTER" x={1840} y={260} boyut={110} hiza="sag" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "than a dummy")} metin="THAN A DUMMY PILL" x={1840} y={355} boyut={52} hiza="sag" renk={RENK.lacivert} />
    </>
  );
};

export default S02;
