// Sahne 42 — karışık sonuç: meyve suyu grubunda yüksek değerler, sektör finansmanı.
import React from "react";
import { BaslikBlok, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t1 = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])} />
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1540} y={180} boyut={110} hiza="orta" />
      <Not t={t} bas={K(0, "higher")} bitis={t1} metin="HIGHER IN JUICE GROUP" x={1540} y={420} hiza="orta" genislik={700} boyut={34} agirlik={800}
        renk={RENK.mercan} />
      <Liste t={t} x={1320} y={500} boyut={36} aralik={100} genislik={560} isaret="nokta" ogeler={[
        { bas: K(0, "blood sugar"), metin: "BLOOD SUGAR ↑", renk: RENK.mercan, bitis: t1 },
        { bas: K(0, "triglycerides"), metin: "TRIGLYCERIDES ↑", renk: RENK.mercan, bitis: t1 },
        { bas: K(0, "body mass"), metin: "BODY MASS INDEX ↑", renk: RENK.mercan, bitis: t1 },
      ]} />
      <Ikon t={t} bas={K(1, "industry")} ad="uyari" x={1540} y={470} boyut={110} zemin={RENK.altin} />
      <Not t={t} bas={K(1, "industry")} metin="CHERRY INDUSTRY FUNDED" x={1540} y={550} hiza="orta" genislik={700} boyut={38} agirlik={800} />
      <Not t={t} bas={K(2, "does not make")} metin="not automatically wrong" x={1540} y={620} hiza="orta" genislik={700} boyut={34} />
      <BaslikBlok t={t} bas={K(2, "wait for")} satirlar={["WAIT FOR", "INDEPENDENT STUDIES"]} x={1540} y={740} boyut={62} hiza="orta" />
    </>
  );
};

export default S42;
