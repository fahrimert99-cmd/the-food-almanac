// Sahne 24 — denemeler soruyu iki yönde de çözemedi.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(1, "either"), metin: "NOT PROVEN", renk: RENK.gri, x: 560 },
    { bas: K(1, "direction"), metin: "NOT RULED OUT", renk: RENK.altin, x: 1220 },
  ];
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "question")} capa={[640, 450]} konum={[300, 260]} metin="THE QUESTION" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "controlled")} bitis={K(1, "trials") - 0.15} metin="NOT CONTROLLED WELL ENOUGH" x={960} y={100} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "couldn't")} metin="THE TRIALS COULDN'T SETTLE IT" x={960} y={100} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(1, "settle")} ad="soru" x={1730} y={520} boyut={140} zemin={RENK.altin} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 880, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} boyut={32} />
          </div>
        );
      })}
    </>
  );
};

export default S24;
