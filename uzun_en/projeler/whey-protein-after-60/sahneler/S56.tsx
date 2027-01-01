// Sahne 56 — kime danışmalı: durum/ilaç listesi, sonra doktor ve eczacı etiketleri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [20, 11, 1880], [100, 56, 1720])}>
        <Etiket t={t} bas={K(0, "doctor")} capa={[765, 800]} konum={[960, 880]} metin="YOUR DOCTOR" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "pharmacist")} capa={[1140, 780]} konum={[1420, 870]} metin="PHARMACIST" renk={RENK.yesil} boyut={32} />
      </Kamera>
      {/* liste: steteskop ile kavanoz arasındaki boş kâğıt */}
      <Liste t={t} x={860} y={110} aralik={82} boyut={33} isaret="nokta" genislik={380}
        ogeler={[
          { bas: K(0, "kidney"), metin: "KIDNEY DISEASE", renk: RENK.altin },
          { bas: K(0, "milk"), metin: "MILK ALLERGY", renk: RENK.altin },
          { bas: K(0, "alendronate"), metin: "ALENDRONATE", renk: RENK.mercan },
          { bas: K(0, "levodopa"), metin: "LEVODOPA", renk: RENK.mercan },
        ]} />
      <BaslikBlok t={t} bas={K(0, "talk")} satirlar={["TALK", "FIRST"]} x={80} y={220} boyut={112} />
    </>
  );
};

export default S56;
