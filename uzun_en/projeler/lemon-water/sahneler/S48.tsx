// Sahne 48 — 5. ipucu: şekeri bırak.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 20, 1810])}>
        <Etiket t={t} bas={K(2, "spoonful of sugar")} capa={[210, 440]} konum={[190, 760]} metin="SUGAR" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(2, "honey")} capa={[850, 520]} konum={[1070, 370]} metin="HONEY" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(1, "Skip")} metin={s.meta.baslik!.satirlar[0]} x={1070} y={230} boyut={118} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "sugar")} ad="carpi" x={560} y={130} boyut={110} zemin={RENK.mercan} />
      <AdimAkisi t={t} x={1450} y={600} boyut={30} numarali={false} adimlar={[
        { bas: K(2, "nearly"), metin: "NEARLY CALORIE FREE", renk: RENK.yesil },
        { bas: K(2, "sweet one"), metin: "SWEET", renk: RENK.mercan },
      ]} />
      <AdimAkisi t={t} x={1450} y={790} boyut={32} numarali={false} adimlar={[
        { bas: K(2, "sugar feeds"), metin: "SUGAR FEEDS", renk: RENK.altin },
        { bas: K(2, "cavities"), metin: "CAVITY BACTERIA", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S48;
