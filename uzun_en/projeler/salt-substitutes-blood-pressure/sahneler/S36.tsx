// Sahne 36: fazla potasyum ve ritim; denemeye alınmayan gruplar.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "heart rhythm")} capa={[700, 370]} konum={[880, 180]} metin="HEART RHYTHM" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Too much")} bitis={cikis} metin="TOO MUCH" x={1180} y={420} boyut={120} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "potassium")} bitis={cikis} metin="POTASSIUM" x={1180} y={560} boyut={120} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "left out") - 0.2} satirlar={s.meta.baslik!.satirlar} x={1100} y={240} boyut={100} />
      <Liste t={t} x={1100} y={480} aralik={140} boyut={40} isaret="carpi" genislik={780} ogeler={[
        { bas: K(1, "known serious"), metin: "Serious kidney disease", renk: RENK.mercan },
        { bas: K(1, "potassium sparing"), metin: "Potassium-sparing water pills", renk: RENK.mercan },
        { bas: K(1, "potassium supplements"), metin: "Potassium supplements", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S;
