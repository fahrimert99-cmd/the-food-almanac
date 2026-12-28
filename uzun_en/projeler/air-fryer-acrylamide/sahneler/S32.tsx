// Sahne 32 — bellekten beslenme bildirimi; dürüst cevap.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1840])}>
        <Etiket t={t} bas={K(0, "remembering")} bitis={gec} capa={[330, 700]} konum={[1240, 370]} metin="FOOD FROM MEMORY" renk={RENK.koyuYesil} />
      </Kamera>
      <Not t={t} bas={K(0, "hard to measure")} metin="hard to measure well" x={1500} y={480} hiza="orta" genislik={640} boyut={44} bitis={gec} />
      <BaslikBlok t={t} bas={K(1, "honest")} satirlar={["UNCERTAIN"]} x={1500} y={220} boyut={120} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "not proven")} satirlar={["NOT PROVEN", "SAFE"]} x={1500} y={480} boyut={82} hiza="orta"
        renkler={[RENK.koyuYesil, RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "any amount")} metin="at any amount" x={1500} y={620} hiza="orta" genislik={640} boyut={36} />
      <BaslikBlok t={t} bas={K(1, "not shown")} satirlar={["NOT SHOWN", "TO CAUSE CANCER"]} x={1500} y={750} boyut={70} hiza="orta"
        renkler={[RENK.lacivert, RENK.lacivert]} />
      <Not t={t} bas={K(1, "in people")} metin="in people" x={1500} y={880} hiza="orta" genislik={640} boyut={36} />
    </>
  );
};

export default S32;
