// Sahne 48 — alışkanlık 1 ve 2: önce yağ/yiyecek, sonra düşük-orta ateş
import React from "react";
import { AbsoluteFill, Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = K(2, "Two");
  return (
    <AbsoluteFill>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 11, 1880], [20, 40, 1790])}>
        <Etiket t={t} bas={K(1, "butter")} bitis={iki} capa={[500, 520]} konum={[230, 190]} metin="BUTTER FIRST" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "turn on")} bitis={iki} capa={[520, 760]} konum={[200, 870]} metin="THEN HEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "low or")} capa={[420, 765]} konum={[200, 870]} metin="SMALL FLAME" renk={RENK.yesil} />
        <Etiket t={t} bas={K(4, "Eggs")} capa={[1015, 630]} konum={[1160, 430]} metin="EGGS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One")} bitis={iki} metin="HABIT 1" x={1360} y={300} boyut={40} renk={RENK.altin} font="inter" aralik={6} />
      <Liste t={t} x={1360} y={370} aralik={96} boyut={38} genislik={520} isaret="onay" ogeler={[
        { bas: K(1, "oil"), metin: "OIL", bitis: iki },
        { bas: K(1, "butter"), metin: "BUTTER", bitis: iki },
        { bas: K(1, "food"), metin: "OR FOOD", bitis: iki },
      ]} />
      <Not t={t} bas={K(1, "before you")} bitis={iki} metin="before the heat goes on" x={1360} y={680} boyut={34} />
      <Baslik t={t} bas={iki} metin="HABIT 2" x={1560} y={300} boyut={40} renk={RENK.altin} font="inter" aralik={6} hiza="orta" />
      <Baslik t={t} bas={K(3, "low or")} metin="LOW OR" x={1560} y={420} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(3, "medium")} metin="MEDIUM" x={1560} y={560} boyut={120} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(4, "Eggs")} metin="eggs · fish · pancakes" x={1560} y={660} boyut={36} hiza="orta" genislik={600} />
      <Not t={t} bas={K(4, "rarely")} metin="rarely need more" x={1560} y={720} boyut={36} hiza="orta" genislik={600} />
    </AbsoluteFill>
  );
};
export default S48;
