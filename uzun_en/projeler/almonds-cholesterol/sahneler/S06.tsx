// Sahne 6 — bir porsiyon: kaç badem, sonra besin değerleri.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const cikis = s.cumleler[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1810])}>
        <Etiket t={t} bas={K(0, "quarter cup")} capa={[420, 560]} konum={[200, 250]} metin="¼ CUP" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One ounce")} bitis={cikis} metin={b.satirlar[0]} x={1430} y={300} boyut={128} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "23") - 0.05} bitis={cikis} vurgu={b.vurgu!} not={b.not} x={1430} y={420} genislik={560} boyut={150} />
      <Baslik t={t} bas={s.cumleler[1].bas} metin="PER OUNCE, ROUGHLY" x={1200} y={250} boyut={76} renk={RENK.koyuYesil} />
      <Liste t={t} x={1210} y={340} aralik={122} boyut={48} genislik={660} isaret="nokta" ogeler={[
        { bas: K(1, "165"), metin: "165 calories", renk: RENK.altin },
        { bas: K(1, "6 grams"), metin: "6 g protein" },
        { bas: K(1, "3 grams"), metin: "3 g fiber", renk: RENK.koyuYesil },
        { bas: K(1, "14 grams"), metin: "14 g fat", renk: RENK.lacivert },
      ]} />
      <KaynakEtiketi t={t} metin={m.etiket!} />
    </>
  );
};

export default S06;
