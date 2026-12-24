// Sahne 38 — eklemek yerine değiştir; kilo almak isteyenler için doktor notu.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[1].bas;
  const hap = (bas: number, x: number, y: number, metin: string, renk: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
        <Hap metin={metin} renk={renk} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "peanut butter")} capa={[670, 730]} konum={[260, 850]} metin="PEANUT BUTTER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "sweet pastry")} capa={[1300, 520]} konum={[1640, 330]} metin="SWEET PASTRY" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "take the place")} bitis={son - 0.2} metin="SWAP, DON'T ADD" x={960} y={180} boyut={110}
        renk={RENK.koyuYesil} hiza="orta" />
      {hap(K(0, "cheese"), 230, 360, "CHEESE", RENK.mercan, son)}
      {hap(K(0, "deli meat"), 230, 470, "DELI MEAT", RENK.mercan, son)}
      <Baslik t={t} bas={K(1, "gain weight")} metin="GAINING WEIGHT OR KEEPING STRENGTH?" x={960} y={140} boyut={68}
        renk={RENK.lacivert} hiza="orta" />
      {hap(K(1, "your doctor"), 960, 232, "ASK YOUR DOCTOR", RENK.altin)}
    </>
  );
};

export default S38;
