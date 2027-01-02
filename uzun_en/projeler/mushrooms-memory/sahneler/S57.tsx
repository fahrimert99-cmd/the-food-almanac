import React from "react";
import { Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Tabağın geri kalanı: sebze, fasulye, balık ve mantar etiketleri
const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(1, "Mushrooms")} capa={[1400, 760]} konum={[1670, 480]} metin="MUSHROOMS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "vegetables")} capa={[720, 240]} konum={[250, 270]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "beans")} capa={[1000, 520]} konum={[1010, 110]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "fish")} capa={[620, 800]} konum={[190, 900]} metin="FISH" renk={RENK.yesil} />
      </Kamera>
      <Not t={t} bas={K(0, "rest of your plate")} bitis={K(1, "Mushrooms")} metin="THE REST OF YOUR PLATE" x={80} y={150} boyut={40} agirlik={800} />
      <Not t={t} bas={K(2, "One food")} metin="NOT ONE FOOD ALONE" x={80} y={70} boyut={44} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};
export default S57;
