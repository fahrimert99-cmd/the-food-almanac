// Sahne 18 — ilişki kanıt değil: yaban mersini yiyenler başka yönlerden de farklı olabilir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSonra = K(2, "Later");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [20, 12, 1860], [60, 50, 1760])}>
        <Etiket t={t} bas={K(1, "blueberries")} capa={[260, 700]} konum={[240, 250]} metin="BLUEBERRIES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "diet")} capa={[1070, 760]} konum={[1330, 900]} metin="DIET" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "lifestyle")} capa={[760, 420]} konum={[690, 170]} metin="LIFESTYLE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "can't prove")} satirlar={s.meta.baslik?.satirlar ?? ["LINKED, NOT", "PROVEN"]} x={1840} y={270} boyut={112} hiza="sag" />
      <Liste t={t} x={1350} y={500} boyut={34} isaret="nokta" genislik={540} ogeler={[
        { bas: K(1, "differ in other ways"), metin: "Other differences", renk: RENK.altin, bitis: tSonra - 0.5 },
        { bas: K(1, "adjust"), metin: "Even after adjusting", renk: RENK.altin, bitis: tSonra - 0.5 },
      ]} />
      <Not t={t} bas={tSonra} metin="LATER IN THIS VIDEO" x={1840} y={520} boyut={30} hiza="sag" renk={RENK.altin} agirlik={800} />
      <Not t={t} bas={K(2, "your own plate")} metin="What it means for your plate" x={1840} y={576} boyut={36} hiza="sag" genislik={640} agirlik={800} />
    </>
  );
};

export default S18;
