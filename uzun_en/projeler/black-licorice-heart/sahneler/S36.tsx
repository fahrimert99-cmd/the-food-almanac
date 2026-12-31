import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Kırmızı ve siyah kâse: farklı tarif; öndeki ada güvenme, listeyi kontrol et.
const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "so still");
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Red")} bitis={son - 0.2} capa={[560, 300]} konum={[330, 190]} renk={RENK.altin} metin="RED TWISTS" />
        <Etiket t={t} bas={K(0, "different recipe")} bitis={K(1, "name") - 0.1} capa={[700, 330]} konum={[880, 130]} renk={RENK.altin} metin="DIFFERENT RECIPE" />
        <Etiket t={t} bas={K(0, "without licorice")} bitis={son - 0.2} capa={[470, 700]} konum={[430, 900]} renk={RENK.altin} metin="OFTEN NO LICORICE ROOT" />
        <Etiket t={t} bas={K(1, "name")} bitis={son - 0.2} capa={[1400, 300]} konum={[1300, 150]} renk={RENK.altin} metin="THE NAME CAN MISLEAD" />
      </Kamera>
      <Baslik t={t} bas={son} metin="CHECK THE INGREDIENT LIST" x={960} y={170} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};
export default S36;
