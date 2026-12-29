// Sahne 23 — et suyu için deneme yok; iddialar başka çalışmalara yaslanıyor.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "bone broth")} capa={[780, 650]} konum={[360, 890]} metin="BONE BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "studies")} capa={[1430, 670]} konum={[1500, 890]} metin="OTHER STUDIES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "could not find")} bitis={t2} satirlar={["NO BROTH", "TRIAL FOUND"]} x={70} y={170} boyut={88} />
      <Liste t={t} x={76} y={360} aralik={86} boyut={38} isaret="carpi" genislik={520} ogeler={[
        { bas: K(0, "joint pain"), metin: "JOINT PAIN", renk: RENK.mercan },
        { bas: K(0, "bone density"), metin: "BONE DENSITY", renk: RENK.mercan },
        { bas: K(0, "broken bones"), metin: "BROKEN BONES", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={K(1, "lean on")} satirlar={["STUDIES OF", "SOMETHING ELSE"]} x={70} y={170} boyut={80} />
    </>
  );
};

export default S23;
