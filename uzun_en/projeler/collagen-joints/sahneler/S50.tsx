// Sahne 50 — "hızlı rahatlama" vaadine dikkat; FDA'nın bulduğu gizli reçeteli ilaçlar.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFda = K(1, "F D A");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "hidden")} capa={[850, 900]} konum={[360, 760]} metin="HIDDEN DRUGS" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Ikon t={t} bas={K(0, "wary")} bitis={tFda - 0.2} ad="uyari" x={330} y={250} boyut={130} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(0, "fast,")} bitis={tFda - 0.2} metin="“FAST, DRAMATIC" x={330} y={400} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "relief")} bitis={tFda - 0.2} metin="RELIEF”?" x={330} y={490} boyut={72} hiza="orta" renk={RENK.mercan} />
      <KaynakEtiketi t={t} bas={tFda} metin="U.S. FDA" />
      <VurguRozet t={t} bas={K(1, "prescription")} vurgu="Rx" not="found in some supplements" x={360} y={300} renk={RENK.mercan} genislik={440} />
      <VurguRozet t={t} bas={K(1, "arthritis")} vurgu="SOLD FOR" not="ARTHRITIS AND PAIN" x={1560} y={360} boyut={72} genislik={440} />
    </>
  );
};

export default S50;
