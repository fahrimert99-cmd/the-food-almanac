// Sahne 8 — lif ve potasyum: iki rozet, sonra "hoş / dikkat" satırları.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [20, 30, 1880], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "fiber")} capa={[900, 370]} konum={[880, 170]} metin="GREENS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "fiber") + 0.25} capa={[760, 780]} konum={[900, 905]} metin="BEANS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "potassium")} capa={[370, 520]} konum={[250, 180]} metin="AVOCADO" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={["FIBER AND", "POTASSIUM"]} x={1500} y={170} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "9")} vurgu="≈9 g" not="fiber" x={1310} y={415} genislik={300} boyut={96} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(0, "700")} vurgu="≈700" not="mg potassium" x={1660} y={415} genislik={340} boyut={96} />
      <Liste t={t} x={1180} y={670} boyut={36} isaret="onay" genislik={700} aralik={90}
        ogeler={[{ bas: K(1, "welcome"), metin: "Welcome for many" }]} />
      <Liste t={t} x={1180} y={760} boyut={36} isaret="nokta" genislik={700}
        ogeler={[{ bas: K(1, "concern"), metin: "A concern for some", renk: RENK.mercan }]} />
    </>
  );
};

export default S08;
