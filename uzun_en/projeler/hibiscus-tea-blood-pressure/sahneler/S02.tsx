// Sahne 2 — hibiskus çayı ve benzer görünümlü içecek.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAyni = K(0, "look-alike"), tBir = K(0, "1");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 30, 1780])}>
        <Etiket t={t} bas={0.1} capa={[640, 760]} konum={[640, 862]} metin="HIBISCUS TEA" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={tAyni} capa={[1315, 760]} konum={[1315, 862]} metin="LOOK-ALIKE DRINK" renk={RENK.altin} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={0.15} vurgu="–7" x={600} y={70} genislik={260} boyut={110} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tBir - 0.1} vurgu="≈ –1" x={1330} y={70} genislik={300} boyut={110} />
      <Baslik t={t} bas={K(1, "who you are")} metin="WHO YOU ARE" x={960} y={98} boyut={64} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "may change")} metin="MAY MATTER" x={960} y={176} boyut={64} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S02;
