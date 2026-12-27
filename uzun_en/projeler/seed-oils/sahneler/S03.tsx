import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Hangi yağla pişirmeli
const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 30, 1790])}>
        <Etiket t={t} bas={K(0, "fats")} capa={[470, 740]} konum={[230, 500]} metin="BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "fats") + 0.2} capa={[1060, 520]} konum={[1600, 450]} metin="LIQUID OIL" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "you'll know")} metin="WHICH FATS TO COOK WITH?" x={960} y={108} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
