// Sahne 49 — şekeri az tut.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(1, "sugar")} capa={[300, 900]} konum={[190, 640]} metin="SUGAR" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "Bottled")} capa={[640, 420]} konum={[940, 320]} metin="BOTTLED DRINK" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Go easy")} satirlar={s.meta.baslik!.satirlar} x={1840} y={200} boyut={116} hiza="sag" />
      <Not t={t} bas={K(2, "added sugar")} metin="Can carry plenty of added sugar" x={1840} y={420} boyut={36} hiza="sag" genislik={700} />
      <AdimAkisi t={t} x={1440} y={580} boyut={30} numarali={false} adimlar={[
        { bas: K(2, "Nutrition Facts"), metin: "CHECK NUTRITION FACTS", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(2, "or brew")} metin="OR" x={1440} y={650} boyut={30} hiza="orta" agirlik={800} renk={RENK.gri} />
      <AdimAkisi t={t} x={1440} y={740} boyut={30} numarali={false} adimlar={[
        { bas: K(2, "brew it"), metin: "BREW IT", renk: RENK.yesil },
        { bas: K(2, "plain"), metin: "DRINK IT PLAIN", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S49;
