// Sahne 10 — görünüş ve koku güvenlik testi değildir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Bacteria")} capa={[1150, 280]} konum={[1610, 240]} metin="BACTERIA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "looks or smells")} bitis={c[1].bas - 0.1} capa={[640, 540]} konum={[300, 300]} metin="LOOKS NORMAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "perfectly fresh")} bitis={gec} capa={[640, 560]} konum={[300, 300]} metin="SEEMS FRESH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "long afternoon")} bitis={gec} capa={[700, 780]} konum={[300, 900]} metin="A LONG AFTERNOON" renk={RENK.lacivert} />
      </Kamera>
      <Liste t={t} x={70} y={170} aralik={84} boyut={40} genislik={560} isaret="carpi" ogeler={[
        { bas: K(2, "sniff"), metin: "A SNIFF", renk: RENK.mercan },
        { bas: K(2, "quick glance"), metin: "A QUICK GLANCE", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={K(2, "not a safety") - 0.1} satirlar={["NOT A SAFETY TEST"]} x={70} y={100} boyut={76} renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S10;
