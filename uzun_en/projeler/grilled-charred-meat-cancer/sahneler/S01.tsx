// Sahne 1 — açılış: kömürleşmiş biftek, marine testi, –87%.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [50, 60, 1750])}>
        <Etiket t={t} bas={K(0, "charred")} capa={[300, 400]} konum={[330, 210]} metin="CHARRED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "grilled chicken")} capa={[830, 520]} konum={[940, 290]} metin="GRILLED CHICKEN" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "marinade")} metin={b.satirlar[0]} x={1850} y={210} boyut={96} hiza="sag" renk={RENK.lacivert} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "lab test")} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(1, "87") - 0.1} vurgu={b.vurgu!} not={b.not} x={1540} y={300} genislik={460} boyut={150} />
      <Not t={t} bas={K(1, "87") + 0.25} metin="cancer-linked compounds" x={1540} y={580} hiza="orta" genislik={520} boyut={36} agirlik={800} />
    </>
  );
};

export default S01;
