// Sahne 36 — finansman notu, sonra yatmadan önce yeme sorusu.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1750])}>
        <Etiket t={t} bas={K(1, "bedtime")} capa={[1160, 470]} konum={[850, 440]} metin="BEDTIME?" renk={RENK.altin} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "industry")} bitis={gec} satirlar={["INDUSTRY", "FUNDED"]} x={90} y={200} boyut={116} />
      <Not t={t} bas={K(0, "funded that")} bitis={gec} metin="Pistachio industry groups paid for that study" x={96} y={400} boyut={32} genislik={620} />
      <Not t={t} bas={K(1, "practical part")} metin="COMING UP: THE PRACTICAL PART" x={96} y={120} boyut={28} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "whether")} satirlar={["IS BEDTIME", "THE MOMENT?"]} x={90} y={230} boyut={100} />
      <Ikon t={t} bas={K(1, "moment")} ad="soru" x={790} y={285} boyut={110} zemin={RENK.altin} />
    </>
  );
};

export default S36;
