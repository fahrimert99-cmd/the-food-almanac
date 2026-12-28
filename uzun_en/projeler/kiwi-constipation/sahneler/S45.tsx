// Sahne 45 — 1. adım: günde iki yeşil kivi.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        {/* görseldeki dikey kâğıt ek izini yumuşat */}
        <div style={{ position: "absolute", left: 1080, top: 0, width: 440, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 36%, ${kagit(1)} 48%, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(0, "green kiwis")} bitis={K(2, "Scooping") - 0.2} capa={[610, 330]} konum={[330, 190]} metin="GREEN KIWI" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(2, "spoon")} capa={[200, 700]} konum={[350, 190]} metin="SCOOP WITH A SPOON" renk={RENK.altin} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "eat")} satirlar={s.meta.baslik!.satirlar} x={1560} y={260} boyut={130} hiza="orta" />
      <Liste t={t} isaret="onay" x={1320} y={520} aralik={100} boyut={40} genislik={560} ogeler={[
        { bas: K(0, "every day"), metin: "EVERY DAY" },
        { bas: K(1, "Breakfast"), metin: "AT BREAKFAST" },
        { bas: K(1, "any time"), metin: "OR ANY TIME" },
      ]} />
      <Ikon t={t} bas={K(1, "remember")} ad="saat" x={1760} y={725} boyut={96} zemin={RENK.altin} />
    </>
  );
};

export default S45;
