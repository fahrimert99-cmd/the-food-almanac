// Sahne 3 — kiler rafı; üstte iki söz: lavaboda ne yapmalı, kutuda ne okumalı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "on the can")} capa={[520, 560]} konum={[210, 450]} metin="THE CAN" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "what to do")} metin="WHAT TO DO" x={520} y={60} boyut={34} agirlik={800} renk={RENK.altin} hiza="orta" genislik={600} />
      <Baslik t={t} bas={K(0, "at the sink")} metin="AT THE SINK" x={520} y={160} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "what to read")} metin="WHAT TO READ" x={1310} y={60} boyut={34} agirlik={800} renk={RENK.altin} hiza="orta" genislik={600} />
      <Baslik t={t} bas={K(0, "on the can")} metin="ON THE CAN" x={1310} y={160} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S03;
