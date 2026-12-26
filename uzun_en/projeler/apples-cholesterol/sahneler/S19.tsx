// Sahne 19 — ölçek: elma ile ilaç; yardımcıdır, tek başına tedavi değil.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 24, 1800])}>
        <Etiket t={t} bas={K(0, "simple food habit")} bitis={son} capa={[570, 620]} konum={[210, 520]} metin="FOOD HABIT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "cholesterol medicines")} bitis={son} capa={[1350, 590]} konum={[1690, 500]} metin="MEDICINE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "helper")} capa={[570, 620]} konum={[220, 800]} metin="HELPER" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "4 percent")} bitis={son} vurgu="–4%" not="LDL · worth noticing" x={260} y={130} boyut={110} genislik={360} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "far smaller")} bitis={son} vurgu="FAR SMALLER" not="than medicines generally aim for" x={1620} y={130} boyut={60} genislik={440} />
      <BaslikBlok t={t} bas={K(2, "helper")} satirlar={["A HELPER,"]} x={440} y={140} boyut={100} hiza="orta" renkler={[RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(2, "not a treatment")} satirlar={["NOT A TREATMENT", "ON ITS OWN"]} x={1640} y={150} boyut={56} hiza="orta" />
    </>
  );
};

export default S19;
