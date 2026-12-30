// Sahne 3: masadaki yiyecekler; kes, at, kazara ısırık.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKes = K(0, "trim"), tAt = K(0, "toss"), tIsirik = K(0, "what to do");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={tKes} capa={[730, 470]} konum={[780, 270]} metin="TRIM: HARD CHEESE" renk={RENK.yesil} />
        <Etiket t={t} bas={tKes + 0.3} capa={[1250, 635]} konum={[1150, 850]} metin="TRIM: FIRM VEG" renk={RENK.yesil} />
        <Etiket t={t} bas={tAt} capa={[470, 440]} konum={[260, 270]} metin="TOSS: BREAD" renk={RENK.mercan} />
        <Etiket t={t} bas={tAt + 0.3} capa={[1390, 510]} konum={[1660, 300]} metin="TOSS: JAM" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "what to trim")} bitis={tIsirik - 0.1} metin="WHAT TO TRIM, WHAT TO TOSS" x={960} y={105} boyut={82} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tIsirik} metin="AND AFTER AN ACCIDENTAL BITE?" x={960} y={105} boyut={82} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S03;
