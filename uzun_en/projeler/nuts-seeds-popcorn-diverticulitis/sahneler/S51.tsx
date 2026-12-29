// Sahne 51 — not defteri: basit bir not tut, gerekirse doktora danış.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// sayfalardaki sahte karalamaları örten küçük yamalar [x, y]
const YAMA: [number, number][] = [[1295, 266], [569, 782]];

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 54, 1740])}>
        {YAMA.map(([x, y]) => (
          <div key={x} style={{ position: "absolute", left: x - 26, top: y - 26, width: 52, height: 52,
            background: "radial-gradient(circle, #F3EEE0 0%, #F3EEE0 55%, rgba(243,238,224,0) 72%)" }} />
        ))}
        <Etiket t={t} bas={K(0, "simple note")} capa={[650, 330]} konum={[280, 290]} metin="SIMPLE NOTE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "particular food")} capa={[1490, 700]} konum={[1640, 480]} metin="WHICH FOOD?" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "doctor")} capa={[1150, 330]} konum={[1580, 290]} metin="ASK YOUR DOCTOR" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(2, "Comfort")} metin="COMFORT MATTERS" x={960} y={130} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S51;
