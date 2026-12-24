// Sahne 5 — vücut üretir, et ve balıktan da alınır; çoğu kasta depolanır.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 24, 1790])}>
        <Etiket t={t} bas={K(0, "compound")} capa={[890, 590]} konum={[940, 860]} metin="CREATINE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "meat")} capa={[990, 360]} konum={[1100, 160]} metin="MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "fish")} capa={[430, 430]} konum={[300, 150]} metin="FISH" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "your body") - 0.1} satirlar={s.meta.baslik!.satirlar} x={1560} y={320} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "stored")} vurgu="MUSCLES" not="where most of it is stored" x={1560} y={610} genislik={500}
        boyut={110} renk={RENK.koyuYesil} />
    </>
  );
};

export default S05;
