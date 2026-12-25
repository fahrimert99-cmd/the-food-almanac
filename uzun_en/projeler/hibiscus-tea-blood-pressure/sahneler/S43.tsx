// Sahne 43: iki etki toplanabilir; baş dönmesi uyarısı.
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(1, "Two things")} bitis={c[2].bas} capa={[1000, 530]} konum={[1150, 760]} metin="PRESSURE CUFF" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "lower pressure")} bitis={c[2].bas} capa={[1060, 440]} konum={[1100, 210]} metin="HIBISCUS TEA" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Why")} bitis={c[2].bas - 0.1} metin="WHY ASK?" x={1620} y={300} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "may add up")} bitis={c[2].bas - 0.1} metin="Two lowering effects may add up" x={1580} y={400} hiza="orta" genislik={640} />
      <Baslik t={t} bas={K(2, "dizzy")} metin="DIZZY?" x={1560} y={190} boyut={130} hiza="orta" renk={RENK.mercan} />
      <Liste t={t} x={1330} y={300} aralik={90} boyut={34} genislik={540} isaret="nokta" ogeler={[
        { bas: K(2, "dizzy"), metin: "Dizzy", renk: RENK.mercan },
        { bas: K(2, "faint"), metin: "Faint", renk: RENK.mercan },
        { bas: K(2, "unusually tired"), metin: "Tired when standing", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1330} y={650} aralik={90} boyut={34} genislik={560} isaret="onay" ogeler={[
        { bas: K(2, "check your pressure"), metin: "Check your pressure" },
        { bas: K(2, "call your care"), metin: "Call your care team" },
      ]} />
    </>
  );
};

export default S43;
