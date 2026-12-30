// Sahne 42 — açlık şekeri ve diğer ölçümlerde fark yok.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 24, 1840])}>
        <Etiket t={t} bas={0.4} capa={[320, 640]} konum={[190, 820]} metin="PISTACHIOS" renk={RENK.yesil} />
        <Etiket t={t} bas={0.7} capa={[850, 640]} konum={[970, 820]} metin="CARB SNACK" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "Fasting")} metin="FASTING SUGAR:" x={1480} y={150} boyut={60} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "essentially")} metin={b.satirlar[0]} x={1480} y={250} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "the same")} vurgu={b.vurgu!} not={b.not} x={1480} y={325} genislik={480} />
      <Not t={t} bas={K(1, "no difference")} metin="ALSO NO DIFFERENCE" x={1270} y={545} boyut={30} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1270} y={600} aralik={84} boyut={36} isaret="nokta" genislik={560} ogeler={[
        { bas: K(1, "A1C"), metin: "A1C" },
        { bas: K(1, "insulin"), metin: "INSULIN" },
        { bas: K(1, "cholesterol"), metin: "CHOLESTEROL" },
        { bas: K(1, "blood pressure"), metin: "BLOOD PRESSURE" },
      ]} />
    </>
  );
};

export default S42;
