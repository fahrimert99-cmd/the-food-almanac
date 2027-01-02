// Sahne 55 — özet: marine et, sık çevir, orta ateş, mikrodalga ön pişirme, yanıkları kes.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "Trim");
  const bitis = son - 0.25;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [80, 36, 1760], [120, 50, 1690])}>
        <Etiket t={t} bas={K(0, "Marinate")} bitis={bitis} capa={[730, 400]} konum={[380, 250]} metin="MARINATE" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "turn often")} bitis={bitis} capa={[1390, 430]} konum={[1580, 260]} metin="TURN OFTEN" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "flame moderate")} bitis={bitis} capa={[770, 610]} konum={[360, 560]} metin="MODERATE FLAME" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "brief microwave")} bitis={bitis} capa={[660, 720]} konum={[420, 870]} metin="BRIEF MICROWAVE FIRST" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(1, "blackened")} capa={[1040, 520]} konum={[1560, 270]} metin="CUT IT AWAY" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={son} metin="TRIM ANYTHING BLACKENED" x={880} y={100} boyut={84} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S55;
