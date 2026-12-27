// Sahne 53 — 4. alışkanlık: yanında ne geliyor; cips yerine sebze.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, VurguRozet } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(3, "Try") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [40, 25, 1830], [0, 0, 1920])}>
        <Etiket t={t} bas={K(2, "guacamole")} bitis={degis} capa={[560, 500]} konum={[1060, 780]} metin="GUACAMOLE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "carrot sticks")} capa={[930, 140]} konum={[1210, 210]} metin="CARROT STICKS" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "cucumber")} capa={[950, 400]} konum={[1230, 430]} metin="CUCUMBER" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Watch")} bitis={degis} satirlar={["WHAT COMES", "WITH IT?"]} x={1860} y={220} boyut={96} hiza="sag" />
      <Liste t={t} x={1280} y={420} isaret="carpi" boyut={40} genislik={580} ogeler={[
        { bas: K(2, "Salty chips"), metin: "Salty chips", renk: RENK.mercan, bitis: degis },
        { bas: K(2, "sodium"), metin: "Plenty of sodium", renk: RENK.mercan, bitis: degis },
        { bas: K(2, "calories"), metin: "Plenty of calories", renk: RENK.mercan, bitis: degis },
      ]} />
      <VurguRozet t={t} bas={K(0, "Four")} vurgu="4" x={1130} y={140} genislik={160} bitis={degis} />
      <Liste t={t} x={1290} y={580} isaret="onay" boyut={42} ogeler={[{ bas: K(3, "peppers"), metin: "Or peppers" }]} />
      <BaslikBlok t={t} bas={K(3, "Try")} satirlar={s.meta.baslik!.satirlar} x={1860} y={800} boyut={96} hiza="sag" />
    </>
  );
};

export default S53;
