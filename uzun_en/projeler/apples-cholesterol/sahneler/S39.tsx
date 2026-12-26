// Sahne 39 — reçeteli ilaçla sınırda ilişki; anket neden-sonuç göstermez.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(1, "But");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [40, 24, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "prescription")} capa={[520, 430]} konum={[260, 270]} metin="PRESCRIPTIONS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "apples caused")} capa={[1420, 420]} konum={[1640, 250]} metin="CAUSE?" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "borderline")} bitis={tAma - 0.3} metin="A BORDERLINE LINK" x={960} y={88} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "fewer")} bitis={tAma - 0.3} metin="with using fewer prescription medicines" x={960} y={142} boyut={32} hiza="orta" genislik={900} agirlik={800} />
      <Baslik t={t} bas={K(1, "can't show")} metin="A SURVEY CAN'T PROVE CAUSE" x={960} y={98} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "one day")} vurgu="1 DAY" not="of eating may not reflect habits" x={1730} y={560} genislik={320} boyut={88} />
    </>
  );
};

export default S39;
