// Sahne 3 — videonun iki vaadi: demleme ve kime danışılmalı.
import React from "react";
import { BaslikBlok, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDem = K(0, "how to brew"), tKim = K(0, "who should");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Ikon t={t} bas={tKim + 0.25} ad="soru" x={1355} y={390} boyut={100} zemin={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={tDem} satirlar={["HOW TO", "BREW IT"]} x={1870} y={240} boyut={88} hiza="sag" />
      <BaslikBlok t={t} bas={tKim} satirlar={["WHO SHOULD", "ASK FIRST"]} x={1870} y={530} boyut={72} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan]} />
    </>
  );
};

export default S03;
