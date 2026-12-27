// Sahne 22 — ek süt ürünleri: arabadaki süt, yoğurt, peynir; porsiyon artışı ve porsiyon tanımı.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <Etiket t={t} bas={K(0, "milk")} capa={[370, 260]} konum={[150, 100]} metin="MILK" renk={RENK.lacivert} boyut={34} />
        <Etiket t={t} bas={K(0, "yogurt")} capa={[620, 420]} konum={[1070, 500]} metin="YOGURT" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(0, "cheese")} capa={[850, 320]} konum={[1070, 260]} metin="CHEESE" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Not t={t} bas={K(0, "Half of the homes")} metin="Half of the homes, chosen at random" x={1540} y={110} hiza="orta" genislik={700} boyut={30} agirlik={800} />
      <Baslik t={t} bas={K(1, "Servings")} metin={b.satirlar[0]} x={1540} y={220} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "two a day")} vurgu={b.vurgu!} not={b.not} x={1540} y={290} genislik={520} boyut={120} />
      <Not t={t} bas={c[2].bas} metin="ONE SERVING ≈" x={1280} y={575} boyut={32} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1280} y={640} aralik={90} boyut={36} isaret="nokta" genislik={600}
        ogeler={[
          { bas: K(2, "cup of milk"), metin: "A cup of milk", renk: RENK.lacivert },
          { bas: K(2, "small tub"), metin: "A small tub of yogurt" },
          { bas: K(2, "slice or two"), metin: "A slice or two of cheese", renk: RENK.altin },
        ]} />
    </>
  );
};

export default S22;
