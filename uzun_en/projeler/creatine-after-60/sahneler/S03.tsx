// Sahne 3 — videonun vaadi: ne kadar alınır, kim önce doktora sormalı.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "how much")} capa={[850, 230]} konum={[390, 330]} metin="HOW MUCH?" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "doctor")} capa={[1210, 870]} konum={[1610, 560]} metin="ASK A DOCTOR FIRST?" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={90} y={150} boyut={84} renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
