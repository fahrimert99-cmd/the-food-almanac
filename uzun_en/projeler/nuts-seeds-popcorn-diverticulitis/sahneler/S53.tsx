// Sahne 53 — büyük çalışmalar: daha yüksek risk yok; gözlemsel veri.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gozlem = K(1, "observational");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [64, 30, 1800])}>
        <Etiket t={t} bas={K(0, "nuts")} capa={[1090, 510]} konum={[1705, 330]} metin="NUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "popcorn")} capa={[480, 520]} konum={[200, 330]} metin="POPCORN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "seeds")} capa={[975, 755]} konum={[1715, 840]} metin="SEEDS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "Large studies")} metin="JAMA 2008 · Annals 2025" />
      <Baslik t={t} bas={K(0, "no higher")} bitis={gozlem - 0.35} metin="NO HIGHER RISK" x={960} y={122} boyut={96}
        hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={gozlem} metin="OBSERVATIONAL" renk={RENK.lacivert} x={960} y={98} boyut={88} hiza="orta" />
      <Not t={t} bas={K(1, "cannot prove")} metin="Not proof of protection" x={960} y={154} hiza="orta" agirlik={800}
        renk={RENK.mercan} genislik={600} />
    </>
  );
};

export default S53;
