// Sahne 6 — kütüğün altındaki ince iplikler: miselyum; takviye alırken önemli.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAd = K(0, "mycelium");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Parcaciklar t={t} bas={K(0, "web")} kaynak={[960, 930]} hedef={[960, 760]} yayilma={1200} hedefYayilma={1000} kavis={-40} adet={40} tohum="mis" />
        <Etiket t={t} bas={K(0, "fine threads")} capa={[420, 830]} konum={[250, 905]} metin="FINE THREADS" renk={RENK.altin} boyut={28} />
      </Kamera>
      <Baslik t={t} bas={tAd} metin="MYCELIUM" x={960} y={105} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "Remember")} metin="REMEMBER THIS WORD" x={60} y={180} boyut={28} renk={RENK.altin} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "supplement")} vurgu="SUPPLEMENT?" not="it matters when you shop" x={1665} y={150} genislik={390} boyut={60} />
    </>
  );
};

export default S06;
