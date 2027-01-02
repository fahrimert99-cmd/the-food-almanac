// Sahne 3 — vaat: gerçek doz ve önce kimin sorması gerektiği.
import React from "react";
import { Etiket, Kamera, Ikon, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "real dose")} capa={[1170, 620]} konum={[1350, 280]} metin="THE REAL DOSE" renk={RENK.mercan} boyut={40} />
        <Etiket t={t} bas={K(0, "who should")} capa={[1415, 815]} konum={[1600, 440]} metin="WHO SHOULD ASK" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Ikon t={t} bas={K(0, "ask first")} ad="soru" x={1760} y={340} zemin={RENK.altin} />
    </>
  );
};

export default S03;
