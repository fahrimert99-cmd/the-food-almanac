// Sahne 50 — kendi tabağını test et: sor, karşılaştır, yaz.
import React from "react";
import { AdimAkisi, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 25, 1830])}>
        <Etiket t={t} bas={K(0, "blood sugar")} bitis={c[2].bas - 0.3} capa={[440, 410]} konum={[300, 220]} metin="YOUR METER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "your own plate")} bitis={K(1, "alone") - 0.4} capa={[1250, 640]} konum={[1500, 870]} metin="YOUR OWN PLATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "alone")} bitis={c[2].bas - 0.3} capa={[1150, 560]} konum={[800, 880]} metin="POTATO ALONE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "full meal")} bitis={c[2].bas - 0.3} capa={[1500, 430]} konum={[1550, 880]} metin="WITH A FULL MEAL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "what you ate")} capa={[1220, 600]} konum={[1430, 880]} metin="WHAT YOU ATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "the reading")} capa={[440, 420]} konum={[500, 900]} metin="THE READING" renk={RENK.mercan} />
      </Kamera>
      <AdimAkisi t={t} x={860} y={90} boyut={30} adimlar={[
        { bas: K(1, "Ask"), metin: "ASK WHEN", renk: RENK.lacivert },
        { bas: K(1, "compare"), metin: "COMPARE", renk: RENK.altin },
        { bas: K(2, "Write down"), metin: "WRITE IT DOWN", renk: RENK.yesil },
        { bas: K(2, "bring it"), metin: "BRING IT", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S50;
