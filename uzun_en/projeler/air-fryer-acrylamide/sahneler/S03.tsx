// Sahne 3 — söz: altın rengi patates, daha az akrilamid.
import React from "react";
import { Baslik, Etiket, Img, Kamera, RENK, SP, kameraYolu, kelimeZamani, staticFile } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* cihazın yanındaki sahte yazı: hemen altındaki temiz tarama çizgileri üstüne kopyalanır */}
        <Img src={staticFile("img/tam/03.jpg")} style={{ position: "absolute", left: 0, top: -80, width: 1920, height: 1080,
          clipPath: "polygon(1106px 452px, 1136px 448px, 1212px 516px, 1206px 550px, 1180px 550px, 1104px 486px)" }} />
        <Etiket t={t} bas={K(0, "golden potatoes")} capa={[560, 640]} konum={[330, 420]} metin="GOLDEN POTATOES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "you'll know")} metin="HOW TO MAKE THEM" x={60} y={170} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "less")} metin="WITH LESS ACRYLAMIDE" x={60} y={275} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
