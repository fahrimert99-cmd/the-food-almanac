// Sahne 7 — potasyum: boş besin değil.
import React from "react";
import { Etiket, Kamera, Baslik, VurguRozet, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tSo = K(1, "So");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [15, 40, 1800])}>
        <Etiket t={t} bas={K(2, "starch")} capa={[620, 450]} konum={[900, 130]} metin="STARCH" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "potassium")} metin={b.satirlar[0]} x={1510} y={270} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "620")} vurgu={b.vurgu!} not="about, in one medium potato" x={1510} y={360} genislik={520} boyut={140} />
      <Baslik t={t} bas={K(1, "not empty")} metin="NOT EMPTY FOOD" x={1510} y={690} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "something useful")} metin="something useful + its starch" x={1510} y={790} hiza="orta" boyut={40} agirlik={800} genislik={700} />
    </>
  );
};

export default S07;
