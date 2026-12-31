import React from "react";
import { Baslik, BaslikBlok, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Sağda: görünüş farkları -> sağlık sorusu -> ilk durak sodyum
const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoru = K(1, "The question");
  const tSira = K(2, "Let's take");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 45, 1800])} />
      <Liste t={t} x={1220} y={330} aralik={130} boyut={60} isaret="nokta" genislik={600} ogeler={[
        { bas: K(0, "look"), metin: "THE LOOK", renk: RENK.altin, bitis: tSoru - 0.1 },
        { bas: K(0, "crunch"), metin: "THE CRUNCH", renk: RENK.altin, bitis: tSoru - 0.1 },
        { bas: K(0, "price"), metin: "THE PRICE", renk: RENK.altin, bitis: tSoru - 0.1 },
      ]} />
      <BaslikBlok t={t} bas={tSoru} bitis={tSira - 0.15} satirlar={s.meta.baslik!.satirlar} x={1440} y={400} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "inside your body")} bitis={tSira - 0.15} metin="does anything change inside your body?" x={1440} y={640} boyut={38} hiza="orta" genislik={620} />
      <Baslik t={t} bas={K(2, "one at a time")} bitis={K(2, "sodium") - 0.15} metin="ONE AT A TIME" x={1440} y={460} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "starting with") + 0.1} metin="FIRST UP" x={1440} y={310} boyut={36} hiza="orta" renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(2, "sodium")} metin="SODIUM" x={1440} y={460} boyut={190} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "your doctor")} metin="the part your doctor is most likely to ask about" x={1440} y={620} boyut={40} hiza="orta" genislik={640} />
    </>
  );
};

export default S06;
