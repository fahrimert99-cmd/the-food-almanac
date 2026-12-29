// Sahne 44 — tansiyon ilacı kullananlar.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "blood pressure pills")} capa={[750, 620]} konum={[620, 210]} metin="BP PILLS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "the juice")} capa={[935, 420]} konum={[1010, 190]} metin="JUICE" renk={RENK.mercan} />
      </Kamera>
      {b && <Baslik t={t} bas={K(0, "blood pressure")} metin={b.satirlar[0]} x={1550} y={230} boyut={100} hiza="orta" renk={RENK.lacivert} />}
      <Ikon t={t} bas={K(0, "careful")} ad="uyari" x={1550} y={380} boyut={120} zemin={RENK.altin} />
      <Liste t={t} x={1280} y={490} aralik={110} boyut={32} isaret="nokta" genislik={600} ogeler={[
        { bas: K(1, "good research"), metin: "NO GOOD RESEARCH ON THE COMBINATION", renk: RENK.mercan },
        { bas: K(2, "may lower"), metin: "JUICE MAY LOWER PRESSURE", renk: RENK.altin },
      ]} />
      {b?.not && <Not t={t} bas={K(2, "telling your doctor")} metin={b.not.toUpperCase()} x={1550} y={750} boyut={40} genislik={560}
        renk={RENK.koyuYesil} agirlik={800} hiza="orta" />}
    </>
  );
};

export default S44;
