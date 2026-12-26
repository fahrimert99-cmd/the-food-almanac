// Sahne 31 — önce düşük demir/anemi; sonra az et-balık yiyenler (non-heme).
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = s.cumleler[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        <Etiket t={t} bas={K(1, "non-heme")} capa={[900, 440]} konum={[260, 270]} metin="NON-HEME IRON" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "non-heme") + 0.2} capa={[1500, 700]} konum={[1640, 880]} metin="PLANT FOODS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "low iron")} bitis={b1} metin="LOW IRON OR ANEMIA" x={960} y={82} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "come first")} bitis={b1} metin="COME FIRST" x={960} y={170} boyut={56} hiza="orta" renk={RENK.mercan} />

      <Not t={t} bas={K(1, "Also worth")} metin="ALSO WORTH A THOUGHT" x={960} y={40} hiza="orta" boyut={30} agirlik={800} renk={RENK.altin} genislik={700} />
      <Baslik t={t} bas={K(1, "little or no")} metin="LITTLE OR NO MEAT OR FISH" x={960} y={134} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S31;
