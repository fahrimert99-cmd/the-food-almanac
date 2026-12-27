// Sahne 4 — kanal adı, ardından avokadonun içi: kabuk, et, çekirdek.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bolunme = MARKA.ad.toUpperCase().split(" ");
  const ust = bolunme.slice(0, -1).join(" "), alt = bolunme[bolunme.length - 1];
  const cikis = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "actually")} capa={[560, 500]} konum={[230, 540]} metin="SKIN" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "inside")} capa={[1055, 440]} konum={[1610, 310]} metin="FLESH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "avocado")} capa={[1200, 590]} konum={[1660, 520]} metin="PIT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={cikis} metin={ust} x={70} y={230} boyut={72} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "Almanac")} bitis={cikis} metin={alt} x={70} y={320} boyut={72} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what's")} metin="WHAT'S" x={70} y={170} boyut={88} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "what's") + 0.2} metin="INSIDE?" x={70} y={266} boyut={88} renk={RENK.koyuYesil} />
    </>
  );
};

export default S04;
