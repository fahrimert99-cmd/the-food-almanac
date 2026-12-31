// Sahne 6 — deney düzeni: su / hafif asitli sıvı, tam güçte 3 dakika.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 60, 1760])}>
        <Etiket t={t} bas={K(0, "water")} capa={[612, 590]} konum={[590, 180]} metin="WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "mildly acidic")} capa={[1120, 800]} konum={[1390, 930]} metin="MILDLY ACIDIC LIQUID" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "standing in")} metin="stand-ins for food" x={1600} y={160} genislik={520} boyut={40} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={K(0, "full power")} metin={b.satirlar[0]} x={1600} y={340} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "three minutes")} vurgu={b.vurgu!} not={b.not} x={1600} y={450} genislik={460} boyut={140} />
    </>
  );
};

export default S06;
