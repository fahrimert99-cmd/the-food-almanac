// Sahne 13 — 90°F üstünde süre 1 saate iner (CDC).
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "perishable food")} capa={[560, 650]} konum={[1010, 850]} metin="PERISHABLE FOOD" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "weather is hot")} metin={b.satirlar[0]} x={1440} y={200} boyut={130} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "above 90")} metin="ABOVE 90°F" x={1440} y={345} boyut={84} hiza="orta" renk={RENK.lacivert} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "CDC")} />}
      <Not t={t} bas={K(0, "shortens")} metin="THE TIME LIMIT SHORTENS" x={1440} y={520} boyut={32} renk={RENK.altin} hiza="orta" agirlik={800} />
      <VurguRozet t={t} bas={K(0, "one hour")} vurgu={b.vurgu!} not="time limit above 90°F" x={1440} y={620} genislik={500} boyut={124} renk={RENK.mercan} />
    </>
  );
};

export default S13;
