// Sahne 13 — bir porsiyon ne demek: üç nesne üzerinde etiket.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "medium")} capa={[400, 620]} konum={[300, 330]} metin="1 MEDIUM POTATO" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "cup")} capa={[900, 420]} konum={[870, 265]} metin="1 CUP BOILED OR MASHED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "four")} capa={[1320, 560]} konum={[1560, 905]} metin="FRIES: 4–6 OUNCES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "serving") - 0.05} metin="ONE SERVING" x={90} y={140} boyut={100} renk={RENK.koyuYesil} />
    </>
  );
};

export default S13;
