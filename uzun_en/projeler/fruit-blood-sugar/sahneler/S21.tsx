// Sahne 21 — şansa bağlı iki grup: en az iki parça / en fazla iki parça meyve.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [20, 12, 1860], [60, 46, 1780])}>
        <Etiket t={t} bas={K(0, "at least")} capa={[560, 460]} konum={[500, 130]} metin="AT LEAST 2 A DAY" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "no more than")} capa={[1090, 560]} konum={[1110, 900]} metin="NO MORE THAN 2" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "by chance")} metin="ASSIGNED BY CHANCE" x={1850} y={250} boyut={30} hiza="sag" renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "half")} satirlar={s.meta.baslik?.satirlar ?? ["MORE FRUIT", "OR LESS?"]} x={1850} y={380} boyut={100} hiza="sag" />
    </>
  );
};

export default S21;
