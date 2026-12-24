// Sahne 29 — cevap: kemik yoğunluğu değişmedi.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(1, "hip")} capa={[830, 190]} konum={[1110, 190]} metin="HIP" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "spine")} capa={[500, 420]} konum={[190, 440]} metin="SPINE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "no")} bitis={c[1].bas - 0.15} metin="NO." x={1440} y={520} boyut={300} hiza="orta" renk={RENK.mercan} />
        <Baslik t={t} bas={K(1, "did not change")} metin="BONE DENSITY:" x={1440} y={430} boyut={108} hiza="orta" renk={RENK.lacivert} />
        <Baslik t={t} bas={K(1, "did not change") + 0.2} metin="NO CHANGE" x={1440} y={580} boyut={132} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S29;
