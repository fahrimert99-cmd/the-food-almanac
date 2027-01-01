// Sahne 50 — adım 2: yediğin proteini say. Yemek etiketleri, sağda başlık ve sonuç maddeleri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHedef = K(1, "near your target");
  const p = K(0, "protein");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 30, 1830])}>
        <Etiket t={t} bas={p} capa={[385, 770]} konum={[170, 930]} metin="EGGS" renk={RENK.yesil} />
        <Etiket t={t} bas={p + 0.3} capa={[500, 880]} konum={[800, 930]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={p + 0.6} capa={[1020, 690]} konum={[1150, 500]} metin="FISH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "shake")} capa={[690, 300]} konum={[1070, 240]} metin="SHAKE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "count")} satirlar={s.meta.baslik!.satirlar} x={1370} y={220} boyut={100} />
      <VurguRozet t={t} bas={K(0, "day or two")} bitis={tHedef - 0.2} vurgu="1–2" not="DAYS" x={1600} y={470} genislik={300} />
      <Not t={t} bas={tHedef} metin="NEAR YOUR TARGET?" x={1372} y={470} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "add little")} metin="A shake may add little besides:" x={1372} y={530} boyut={30} genislik={500} />
      <Liste t={t} x={1372} y={596} isaret="nokta" genislik={480} ogeler={[
        { bas: K(1, "calories"), metin: "CALORIES", renk: RENK.mercan },
        { bas: K(1, "cost"), metin: "COST", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S50;
