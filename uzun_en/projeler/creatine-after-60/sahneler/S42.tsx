// Sahne 42 — diyabet, tansiyon, kalp hastalığı ya da reçeteli ilaç: eczacıya sor.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(1, "Ask your doctor") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        {/* hap kutusundaki bozuk yazıları örten yamalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="265,356 360,331 368,355 275,379" fill="#E9E0CB" />
          <polygon points="440,313 620,275 628,297 449,335" fill="#E9E0CB" />
        </svg>
        <Etiket t={t} bas={K(0, "prescription medicines")} capa={[560, 500]} konum={[480, 150]} metin="PRESCRIPTIONS" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "same goes")} bitis={tSor} metin="ASK FIRST IF YOU HAVE" x={1290} y={250} boyut={30} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1290} y={330} aralik={96} boyut={34} genislik={590} isaret="nokta" ogeler={[
        { bas: K(0, "diabetes"), metin: "DIABETES", bitis: tSor },
        { bas: K(0, "high blood pressure"), metin: "HIGH BLOOD PRESSURE", bitis: tSor },
        { bas: K(0, "heart disease"), metin: "HEART DISEASE", bitis: tSor },
        { bas: K(0, "prescription medicines"), metin: "PRESCRIPTIONS", bitis: tSor, renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(0, "affect the kidneys")} bitis={tSor} metin="Conditions can affect the kidneys" x={1290} y={730} boyut={30} />
      <Baslik t={t} bas={K(1, "Ask your doctor")} metin={s.meta.baslik!.satirlar[0]} x={1860} y={420} boyut={100} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "pharmacist")} metin={s.meta.baslik!.satirlar[1]} x={1860} y={536} boyut={80} hiza="sag" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "before you start")} metin="before you start" x={1860} y={620} hiza="sag" boyut={40} />
    </>
  );
};

export default S42;
