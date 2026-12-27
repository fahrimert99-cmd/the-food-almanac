// Sahne 2 — terazi: tek tür hata, birçok deneme, kazanç mütevazı.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "one kind")} capa={[1350, 600]} konum={[1640, 430]} metin="ONE KIND OF SLIP" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "many trials")} capa={[520, 570]} konum={[270, 430]} metin="MANY TRIALS" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "the gain")} metin="THE GAIN:" x={70} y={140} boyut={78} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "modest")} metin="MODEST" x={70} y={250} boyut={118} renk={RENK.koyuYesil} />
    </>
  );
};

export default S02;
