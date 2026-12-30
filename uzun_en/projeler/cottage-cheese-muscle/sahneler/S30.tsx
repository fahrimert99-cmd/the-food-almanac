// Sahne 30 — öğün başına ≈28 g: sağdaki boş kâğıtta rozet; sonda "tahmin, kural değil".
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKg = K(0, "0.4 grams"), t28 = K(0, "28 grams"), tEst = K(1, "estimate");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1780])}>
        <Etiket t={t} bas={K(0, "average")} capa={[380, 530]} konum={[360, 215]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tKg} bitis={t28 - 0.3} metin="≈ 0.4 g" x={1400} y={400} boyut={170} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(0, "per kilogram")} bitis={t28 - 0.3} metin="PER KILOGRAM" x={1400} y={560} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={t28 - 0.1} metin={b.satirlar[0]} x={1400} y={230} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={t28} vurgu={b.vurgu!} not={b.not} x={1400} y={320} genislik={600} boyut={160} />
      <Liste t={t} x={1190} y={660} aralik={92} boyut={36} isaret="nokta" genislik={680} ogeler={[
        { bas: tEst, metin: "An estimate from pooled", renk: RENK.altin },
        { bas: K(1, "lab studies"), metin: "lab studies in men", renk: RENK.altin },
        { bas: K(1, "not a strict"), metin: "Not a strict rule", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S30;
