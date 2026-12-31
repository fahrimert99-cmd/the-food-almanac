// Sahne 3 — gözlük, paket ve çaydanlık: etiketi oku, kim uzak durmalı.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "label")} capa={[880, 700]} konum={[1500, 920]} metin="THE LABEL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "read")} satirlar={["READ THE", "LABEL"]} x={80} y={150} boyut={104} />
      <BaslikBlok t={t} bas={K(0, "who")} satirlar={["WHO SHOULD", "SKIP IT?"]} x={80} y={390} boyut={62} renkler={[RENK.mercan, RENK.mercan]} />
      <Ikon t={t} bas={K(0, "skip")} ad="soru" x={480} y={270} boyut={96} zemin={RENK.mercan} />
    </>
  );
};

export default S03;
